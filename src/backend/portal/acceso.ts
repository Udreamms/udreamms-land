import type { NextRequest } from "next/server";
import { admin, db } from "@/backend/firebase/admin";
import { accesoPorPerfil, type Acceso } from "@/ui2027/portal/accesoPlan";

export async function sesionDe(req: NextRequest): Promise<{ uid: string; email: string } | null> {
  const h = req.headers.get("authorization") || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!token || !admin.apps.length) return null;
  try {
    const d = await admin.auth().verifyIdToken(token);
    return { uid: d.uid, email: (d.email || "").toLowerCase() };
  } catch {
    return null;
  }
}

/** Lo que el plan del estudiante le abre. Mi proceso sigue abierto si ya tenía un expediente. */
export async function accesoDe(uid: string, email: string): Promise<Acceso> {
  if (!db) return { proceso: false, programa: false, libro: false, vida: false, vidaCompleta: false };
  const perfil = (await db.collection("users").doc(uid).get()).data();
  const acceso = accesoPorPerfil(perfil);
  if (!acceso.proceso && email) {
    const casos = await db.collection("solicitudes_visas").where("email", "==", email).limit(1).get();
    if (!casos.empty) acceso.proceso = true;
  }
  return acceso;
}
