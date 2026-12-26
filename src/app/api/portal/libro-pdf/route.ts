import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { admin, db } from "@/backend/firebase/admin";
import { tieneLibro } from "@/ui2027/portal/accesoLibro";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEMO = process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_PORTAL_DEMO === "1";

/** PDF de Mi libro digital: solo para quien compró el libro o el plan Hazlo tú. */
export async function GET(req: NextRequest) {
  if (!DEMO) {
    const h = req.headers.get("authorization") || "";
    const token = h.startsWith("Bearer ") ? h.slice(7) : "";
    if (!token || !admin.apps.length || !db) return NextResponse.json({ error: "Inicia sesión" }, { status: 401 });
    let uid = "";
    try {
      uid = (await admin.auth().verifyIdToken(token)).uid;
    } catch {
      return NextResponse.json({ error: "Inicia sesión" }, { status: 401 });
    }
    const perfil = (await db.collection("users").doc(uid).get()).data();
    if (!tieneLibro(perfil)) return NextResponse.json({ error: "Este libro es para quien lo compró" }, { status: 403 });
  }
  const pdf = await readFile(path.join(process.cwd(), "privado", "libro-visa-de-estudiante.pdf"));
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Udreamms-libro-visa-de-estudiante.pdf"',
      "Cache-Control": "private, no-store",
    },
  });
}
