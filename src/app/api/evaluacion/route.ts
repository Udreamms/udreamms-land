import { NextResponse } from "next/server";
import { db, admin } from "@/backend/firebase/admin";

export const runtime = "nodejs";

/**
 * Embudo de asesoría gratis 2027: Evaluación → Filtro → Reunión.
 *
 * Cada persona tiene un id de sesión. La tarjeta del contacto se guarda en el
 * primer grupo del tablero de leads (`kanban-groups`), con el id de sesión como
 * id de la tarjeta, así cada paso completa la misma tarjeta y no se duplica.
 * El avance de cada paso queda además en `evaluacion-sesiones`.
 */
const SESIONES = "evaluacion-sesiones";

const limpio = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid", "ref", "referrer"];
function utmLimpio(raw: any): Record<string, string> {
  const out: Record<string, string> = {};
  for (const k of UTM) {
    const v = limpio(raw?.[k], 200);
    if (v) out[k] = v;
  }
  return out;
}

async function tarjeta(sessionId: string) {
  if (!db) return null;
  const grupos = await db.collection("kanban-groups").orderBy("order", "asc").limit(1).get();
  if (grupos.empty) throw new Error("No hay grupos en el tablero de leads.");
  return grupos.docs[0].ref.collection("cards").doc(sessionId);
}

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  // Campo trampa: solo los bots lo llenan.
  if (limpio(body?.website)) return NextResponse.json({ ok: true });

  const sessionId = limpio(body?.sessionId, 64);
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(sessionId)) {
    return NextResponse.json({ error: "Sesión inválida" }, { status: 400 });
  }
  if (!db) {
    console.error("[evaluacion] Firebase Admin no está configurado.");
    return NextResponse.json({ error: "No se pudo guardar." }, { status: 503 });
  }

  const paso = limpio(body?.paso, 20);
  const ahora = admin.firestore.FieldValue.serverTimestamp();
  const utm = utmLimpio(body?.utm);

  try {
    if (paso === "contacto") {
      const nombre = limpio(body?.nombre, 100);
      const correo = limpio(body?.correo, 150).toLowerCase();
      const whatsapp = limpio(body?.whatsapp, 30);
      const digitos = whatsapp.replace(/\D/g, "");
      if (!nombre || !/^\S+@\S+\.\S+$/.test(correo) || digitos.length < 8 || digitos.length > 15) {
        return NextResponse.json({ error: "Datos de contacto inválidos" }, { status: 400 });
      }
      const ref = await tarjeta(sessionId);
      await ref!.set(
        {
          contactName: nombre,
          contactEmail: correo,
          contactNumber: whatsapp,
          contactNumberClean: digitos,
          source: "evaluacion-web-2027",
          leadStatus: "contacto",
          sessionId,
          utm,
          messages: [],
          lastMessage: "",
          createdAt: ahora,
          updatedAt: ahora,
        },
        { merge: true }
      );
      await db.collection(SESIONES).doc(sessionId).set({ sessionId, paso: "contacto", utm, updatedAt: ahora }, { merge: true });
      return NextResponse.json({ ok: true });
    }

    if (paso === "filtro") {
      const respuestas: Record<string, string> = {};
      for (const [k, v] of Object.entries(body?.respuestas || {})) respuestas[limpio(k, 4)] = limpio(v, 80);
      const resultado = body?.resultado === "si" ? "si" : "no";
      const ref = await tarjeta(sessionId);
      await ref!.set({ filtro: respuestas, filtroResultado: resultado, leadStatus: "filtro-" + resultado, updatedAt: ahora }, { merge: true });
      await db.collection(SESIONES).doc(sessionId).set({ paso: "filtro", respuestas, resultado, updatedAt: ahora }, { merge: true });
      return NextResponse.json({ ok: true });
    }

    if (paso === "agenda") {
      const horario = limpio(body?.horario, 120);
      if (!horario) return NextResponse.json({ error: "Horario inválido" }, { status: 400 });
      const ref = await tarjeta(sessionId);
      await ref!.set({ reunionSolicitada: horario, leadStatus: "reunion-solicitada", updatedAt: ahora }, { merge: true });
      await db.collection(SESIONES).doc(sessionId).set({ paso: "agenda", horario, updatedAt: ahora }, { merge: true });
      return NextResponse.json({ ok: true });
    }

    if (paso === "ingles") {
      // Clase de inglés gratis (/visa#ingles). Va en su propia tarjeta para no
      // mezclarse con la de la asesoría de la misma persona.
      const nombre = limpio(body?.nombre, 100);
      const correo = limpio(body?.correo, 150).toLowerCase();
      const whatsapp = limpio(body?.whatsapp, 30);
      const digitos = whatsapp.replace(/\D/g, "");
      const nivel = ["Básico", "Intermedio", "Avanzado"].includes(body?.nivel) ? body.nivel : "";
      if (!nombre || !/^\S+@\S+\.\S+$/.test(correo) || digitos.length < 8 || digitos.length > 15) {
        return NextResponse.json({ error: "Datos de contacto inválidos" }, { status: 400 });
      }
      const ref = await tarjeta(sessionId + "-ingles");
      await ref!.set(
        {
          contactName: nombre,
          contactEmail: correo,
          contactNumber: whatsapp,
          contactNumberClean: digitos,
          source: "ingles-web-2027",
          leadStatus: "clase-ingles",
          nivelIngles: nivel,
          sessionId,
          utm,
          messages: [],
          lastMessage: "",
          createdAt: ahora,
          updatedAt: ahora,
        },
        { merge: true }
      );
      return NextResponse.json({ ok: true });
    }

    if (paso === "lista") {
      // "¿Ya estás en Estados Unidos?" de Inicio: solo el correo, en su propia tarjeta.
      const correo = limpio(body?.correo, 150).toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(correo)) {
        return NextResponse.json({ error: "Correo inválido" }, { status: 400 });
      }
      const ref = await tarjeta(sessionId + "-lista");
      await ref!.set(
        {
          contactName: correo,
          contactEmail: correo,
          source: "lista-eeuu-web-2027",
          leadStatus: "lista-eeuu",
          sessionId,
          utm,
          messages: [],
          lastMessage: "",
          createdAt: ahora,
          updatedAt: ahora,
        },
        { merge: true }
      );
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Paso desconocido" }, { status: 400 });
  } catch (e: any) {
    console.error("[evaluacion] Error guardando:", e?.message);
    return NextResponse.json({ error: "No se pudo guardar." }, { status: 500 });
  }
}
