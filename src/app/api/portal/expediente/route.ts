import { NextRequest, NextResponse } from "next/server";
import { admin, db } from "@/backend/firebase/admin";
import { accesoDe } from "@/backend/portal/acceso";

/**
 * Expediente del estudiante para la plataforma 2027 (Mi proceso).
 *
 * Escribe en el mismo documento `solicitudes_visas/case_<correo>_f1[_<n>]` que usaba la
 * plataforma anterior, con los mismos campos, así el panel del equipo (/staff) lo sigue viendo igual.
 * A diferencia de /api/portal/submission, aquí el correo sale de la sesión (token de Firebase),
 * no del cuerpo de la petición: cada estudiante solo puede leer y cambiar su propio expediente.
 *
 * GET  ?persona=1            → { expediente, personas: ["1","2"...] }
 * POST { persona, formData }  → guarda los datos (se fusionan con lo que ya había)
 * POST { persona, documento, archivo: { url, nombre, tipo, tamano } } → anota un documento ya subido
 */

const DOCUMENTOS = [
  "i20Doc", "acceptanceLetterDoc", "passportDoc", "sevisDoc", "ds160Doc",
  "embassyAppointmentDoc", "bankStatementDoc", "photoUrl", "affidavitDoc",
] as const;
type Documento = (typeof DOCUMENTOS)[number];

const MAX_BYTES = 15 * 1024 * 1024;

async function sesion(req: NextRequest): Promise<{ email: string; uid: string } | null> {
  const h = req.headers.get("authorization") || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!token || !admin.apps.length) return null;
  try {
    const d = await admin.auth().verifyIdToken(token);
    return d.email ? { email: d.email.toLowerCase(), uid: d.uid } : null;
  } catch {
    return null;
  }
}

const limpiaPersona = (p: unknown) => (typeof p === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(p) ? p : "1");

function idCaso(email: string, persona: string) {
  const clave = email.toLowerCase().replace(/[^a-zA-Z0-9]/g, "_");
  return persona === "1" ? `case_${clave}_f1` : `case_${clave}_f1_${persona}`;
}

/** Quita la copia en base64 cuando el archivo ya está en Storage. */
function sinBase64(caso: any) {
  for (const k of DOCUMENTOS) {
    const d = caso?.[k];
    if (d && typeof d === "object" && d.dataUrl && d.url) {
      const { dataUrl, ...resto } = d;
      caso[k] = resto;
    }
  }
  return caso;
}

export async function GET(req: NextRequest) {
  const s = await sesion(req);
  if (!s) return NextResponse.json({ error: "Sin sesión" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Sin base de datos" }, { status: 503 });
  if (!(await accesoDe(s.uid, s.email)).proceso) return NextResponse.json({ error: "Tu plan no incluye Mi proceso" }, { status: 403 });
  const persona = limpiaPersona(new URL(req.url).searchParams.get("persona"));

  const [snap, porCorreo] = await Promise.all([
    db.collection("solicitudes_visas").doc(idCaso(s.email, persona)).get(),
    db.collection("solicitudes_visas").where("email", "==", s.email).select("applicantId", "visaType").get(),
  ]);
  const personas = Array.from(
    new Set(["1", ...porCorreo.docs.filter((d) => d.data().visaType !== "B-2").map((d) => String(d.data().applicantId || "1"))]),
  ).sort((a, b) => Number(a) - Number(b) || a.localeCompare(b));

  return NextResponse.json({ expediente: snap.exists ? sinBase64(snap.data()) : null, personas });
}

export async function POST(req: NextRequest) {
  const s = await sesion(req);
  if (!s) return NextResponse.json({ error: "Sin sesión" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Sin base de datos" }, { status: 503 });
  if (!(await accesoDe(s.uid, s.email)).proceso) return NextResponse.json({ error: "Tu plan no incluye Mi proceso" }, { status: 403 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Petición inválida" }, { status: 400 });
  const persona = limpiaPersona(body.persona);
  const ref = db.collection("solicitudes_visas").doc(idCaso(s.email, persona));
  const previo = await ref.get();
  const ahora = new Date().toISOString();
  const cambios: Record<string, any> = { id: ref.id, applicantId: persona, email: s.email, visaType: "F-1", updatedAt: ahora };

  // 1) Datos del DS-160
  if (body.formData && typeof body.formData === "object") {
    const datos: Record<string, string> = {};
    for (const [k, v] of Object.entries(body.formData)) {
      if (/^[a-z0-9_]{1,60}$/.test(k) && (typeof v === "string" || typeof v === "number")) datos[k] = String(v).slice(0, 4000);
    }
    const anterior = (previo.data()?.formData || {}) as Record<string, string>;
    const fd = { ...anterior, ...datos };
    cambios.formData = fd;
    const nombre = `${fd.nombres || ""} ${fd.apellidos || ""}`.trim();
    if (nombre) cambios.name = nombre;
    if (fd.celular_contacto) cambios.phone = fd.celular_contacto;
    if (fd.nombre_escuela) cambios.schoolName = fd.nombre_escuela;
  }

  // 2) Un documento. El archivo ya lo subió el navegador a Storage (uploads/<uid>/…, la regla
  //    de Storage solo deja escribir ahí a su dueño); aquí solo se anota en el expediente.
  if (body.documento) {
    const clave = body.documento as Documento;
    if (!DOCUMENTOS.includes(clave)) return NextResponse.json({ error: "Documento inválido" }, { status: 400 });
    const a = body.archivo || {};
    const url = String(a.url || "");
    const bucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "";
    const prefijo = `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encodeURIComponent(`uploads/${s.uid}/`)}`;
    if (!bucket || !url.startsWith(prefijo)) return NextResponse.json({ error: "Archivo inválido" }, { status: 400 });
    const tipo = String(a.tipo || "");
    if (!/^(application\/pdf|image\/(jpeg|png|webp|heic|heif))$/.test(tipo)) {
      return NextResponse.json({ error: "Sube un PDF o una foto" }, { status: 400 });
    }
    const nombre = String(a.nombre || "archivo").replace(/[^a-zA-Z0-9._ -]/g, "_").slice(0, 120);
    const tamano = Math.min(Number(a.tamano) || 0, MAX_BYTES);
    if (clave === "photoUrl") {
      cambios.photoUrl = url;
      cambios.photoEstado = "revision";
    } else {
      // Mismo formato que el panel del equipo ({ name, type, url, size }); un archivo nuevo vuelve a revisión.
      cambios[clave] = { name: nombre, type: tipo, url, size: tamano, estado: "revision", subidoEn: ahora };
    }
  }

  if (previo.exists) {
    await ref.set(cambios, { merge: true });
  } else {
    await ref.set({
      ...cambios,
      name: cambios.name || s.email,
      schoolName: cambios.schoolName || "Sin escuela seleccionada",
      schoolState: "",
      submittedAt: ahora.split("T")[0],
      status: "nuevos",
      createdAt: ahora,
      formData: cambios.formData || {},
    });
  }

  const guardado = await ref.get();
  return NextResponse.json({ ok: true, expediente: sinBase64(guardado.data()) });
}
