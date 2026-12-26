import { NextRequest, NextResponse } from "next/server";
import { admin, db } from "@/backend/firebase/admin";
import { sesionDe } from "@/backend/portal/acceso";
import { COL, comisionesDe, estadoVisible, resumir, type EstadoVisible } from "@/backend/afiliados/comisiones";

/**
 * Recomienda y gana (plataforma 2027).
 * GET  → { codigo, amigos: [{ nombre, donde, estado, ganas }], resumen }
 * POST → { metodo, datos } "Solicitar mi pago": deja la solicitud para el equipo (no envía dinero).
 *
 * - El código personal se guarda en users/{uid}.referralCode y se reserva en referral_codes/{codigo}.
 * - Un amigo cuenta cuando crea su cuenta después de entrar con udreamms.com/r/<codigo> o ?ref=<codigo> (users.referredBy).
 * - Lo ganado sale de comisiones/ (src/backend/afiliados/comisiones.ts): se crea cuando Stripe confirma el pago,
 *   queda disponible 7 días después y se cancela si hay reembolso.
 */

const NOMBRE_ESTADO: Record<EstadoVisible, string> = {
  en_espera: "En espera",
  disponible: "Disponible",
  pagada: "Pagado",
  cancelada: "Reembolsado",
};

const base = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12) || "AMIGO";

export async function GET(req: NextRequest) {
  const h = req.headers.get("authorization") || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!token || !admin.apps.length || !db) return NextResponse.json({ error: "Sin sesión" }, { status: 401 });
  let uid = "";
  try {
    uid = (await admin.auth().verifyIdToken(token)).uid;
  } catch {
    return NextResponse.json({ error: "Sin sesión" }, { status: 401 });
  }
  const base_db = db;
  const userRef = base_db.collection("users").doc(uid);
  const user = (await userRef.get()).data() || {};

  // 1) Código personal (se crea una sola vez)
  let codigo: string = user.referralCode || "";
  if (!codigo) {
    const raiz = base(String(user.displayName || user.email || "").split(/[\s@]/)[0]);
    for (let i = 0; i < 20 && !codigo; i++) {
      const intento = i === 0 ? raiz : `${raiz}${Math.floor(10 + Math.random() * 990)}`;
      try {
        await base_db.collection("referral_codes").doc(intento).create({ uid, createdAt: new Date().toISOString() });
        codigo = intento;
      } catch {
        /* ya existe: probar otro */
      }
    }
    if (!codigo) return NextResponse.json({ error: "No se pudo crear el código" }, { status: 500 });
    await userRef.set({ referralCode: codigo }, { merge: true });
  }

  // 2) Amigos que crearon su cuenta con el código, y lo ganado por cada uno
  const [snap, comisiones] = await Promise.all([
    base_db.collection("users").where("referredBy", "==", codigo).limit(200).get(),
    comisionesDe(uid),
  ]);
  const ahora = Date.now();
  const porComprador = new Map(
    comisiones.filter((c) => c.tipo === "venta" && c.comprador?.uid).map((c) => [c.comprador!.uid!, c]),
  );
  const amigos = snap.docs.map((d) => {
    const u = d.data();
    const partes = String(u.displayName || u.email || "Amigo").split(/\s+/);
    const nombre = partes.length > 1 ? `${partes[0]} ${partes[1].charAt(0).toUpperCase()}.` : partes[0].split("@")[0];
    const c = porComprador.get(d.id);
    const e = c ? estadoVisible(c, ahora) : null;
    return {
      nombre,
      donde: c?.plan || "Creó su cuenta",
      estado: e ? NOMBRE_ESTADO[e] : "En proceso",
      ganas: c && e !== "cancelada" ? c.monto : 0,
    };
  });
  const r = resumir(comisiones, ahora);
  return NextResponse.json({
    codigo,
    amigos,
    resumen: {
      invitados: amigos.length,
      enProceso: amigos.filter((a) => a.estado === "En proceso").length,
      compraron: r.ventas,
      ganado: Math.max(0, r.enEspera + r.disponible + r.pagado),
      enEspera: Math.max(0, r.enEspera),
      disponible: Math.max(0, r.disponible),
      pagado: r.pagado,
      hazloTu: r.hazloTu,
    },
  });
}

export async function POST(req: NextRequest) {
  const s = await sesionDe(req);
  if (!s || !db) return NextResponse.json({ error: "Sin sesión" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const metodo = body?.metodo === "PayPal" || body?.metodo === "Transferencia bancaria" ? body.metodo : "";
  if (!metodo) return NextResponse.json({ error: "Elige un método" }, { status: 400 });
  const datos = String(body?.datos || "").slice(0, 500);
  const r = resumir(await comisionesDe(s.uid));
  if (r.disponible <= 0) return NextResponse.json({ error: "Aún no tienes dinero disponible" }, { status: 400 });
  const abiertas = await db
    .collection(COL("solicitudes_pago_afiliados"))
    .where("afiliadoUid", "==", s.uid)
    .where("estado", "==", "pendiente")
    .limit(1)
    .get();
  const ahora = new Date().toISOString();
  const solicitud = { afiliadoUid: s.uid, email: s.email, monto: r.disponible, metodo, datos, estado: "pendiente", creadaEn: ahora };
  if (abiertas.empty) await db.collection(COL("solicitudes_pago_afiliados")).add(solicitud);
  else await abiertas.docs[0].ref.update({ monto: r.disponible, metodo, datos, actualizadaEn: ahora });
  await db.collection(COL("afiliados")).doc(s.uid).set({ metodoPago: metodo, datosPago: datos }, { merge: true });
  return NextResponse.json({ ok: true, monto: r.disponible });
}
