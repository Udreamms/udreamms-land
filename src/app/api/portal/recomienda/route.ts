import { NextRequest, NextResponse } from "next/server";
import { admin, db } from "@/backend/firebase/admin";

/**
 * Recomienda y gana (plataforma 2027).
 * GET → { codigo, amigos: [{ nombre, donde, estado, ganas }], resumen }
 *
 * - El código personal se guarda en users/{uid}.referralCode y se reserva en referral_codes/{codigo}.
 * - Un amigo cuenta cuando crea su cuenta después de entrar con ?ref=<codigo> (users.referredBy).
 * - Gana $10 si compra Hazlo tú y $50 si compra Esencial o Llegada.
 */

const GANANCIA: { campo: string; donde: string; ganas: number }[] = [
  { campo: "purchased_plan_llegada", donde: "Plan Llegada", ganas: 50 },
  { campo: "purchased_plan_esencial", donde: "Plan Esencial", ganas: 50 },
  { campo: "purchased_plan_hazlo_tu", donde: "Programa Hazlo tú", ganas: 10 },
];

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

  // 2) Amigos que crearon su cuenta con el código
  const snap = await base_db.collection("users").where("referredBy", "==", codigo).limit(200).get();
  const amigos = snap.docs.map((d) => {
    const u = d.data();
    const partes = String(u.displayName || u.email || "Amigo").split(/\s+/);
    const nombre = partes.length > 1 ? `${partes[0]} ${partes[1].charAt(0).toUpperCase()}.` : partes[0].split("@")[0];
    const compra = GANANCIA.find((g) => u[g.campo]);
    return {
      nombre,
      donde: compra ? compra.donde : "Creó su cuenta",
      estado: compra ? "Compró" : "En proceso",
      ganas: compra ? compra.ganas : 0,
      hazloTu: compra?.campo === "purchased_plan_hazlo_tu",
    };
  });
  const ganado = amigos.reduce((t, a) => t + a.ganas, 0);
  const pagado = Number(user.referralPaid || 0);
  return NextResponse.json({
    codigo,
    amigos,
    resumen: {
      invitados: amigos.length,
      enProceso: amigos.filter((a) => a.estado !== "Compró").length,
      compraron: amigos.filter((a) => a.estado === "Compró").length,
      ganado,
      disponible: Math.max(0, ganado - pagado),
      hazloTu: amigos.filter((a) => a.hazloTu).length,
    },
  });
}
