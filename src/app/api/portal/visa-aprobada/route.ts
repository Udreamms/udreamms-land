import { NextRequest, NextResponse } from "next/server";
import { admin, db } from "@/backend/firebase/admin";
import { sesionDe } from "@/backend/portal/acceso";

export const dynamic = "force-dynamic";

/**
 * "¡Me aprobaron la visa!": abre gratis el comienzo de Vida en Estados Unidos
 * (users/{uid}.visaAprobada) y deja un aviso para el panel del equipo en
 * avisos_equipo/visa_<uid> (tipo "visa_aprobada", leido: false).
 */
export async function POST(req: NextRequest) {
  const s = await sesionDe(req);
  if (!s) return NextResponse.json({ error: "Sin sesión" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Sin base de datos" }, { status: 503 });
  const ref = db.collection("users").doc(s.uid);
  const perfil = (await ref.get()).data() || {};
  if (perfil.visaAprobada) return NextResponse.json({ ok: true, yaEstaba: true });
  const ahora = admin.firestore.FieldValue.serverTimestamp();
  await ref.set({ visaAprobada: { fecha: ahora, origen: "portal" } }, { merge: true });
  await db.collection("avisos_equipo").doc(`visa_${s.uid}`).set({
    tipo: "visa_aprobada",
    uid: s.uid,
    email: s.email,
    nombre: perfil.displayName || perfil.name || "",
    fecha: ahora,
    leido: false,
  });
  return NextResponse.json({ ok: true });
}
