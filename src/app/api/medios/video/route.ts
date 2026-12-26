import { NextRequest, NextResponse } from "next/server";
import { admin, db } from "@/backend/firebase/admin";
import { VIDEOS_PAGO } from "@/config/videosPago";
import { puedeVer } from "@/ui2027/portal/accesoVideos";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BUCKET = "udreamms-platform-1.firebasestorage.app";

/** Enlace firmado (6 horas) a un video de pago, solo para quien compró lo que lo incluye. */
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") || "";
  const grupo = VIDEOS_PAGO[id];
  if (!grupo) return NextResponse.json({ error: "Video no encontrado" }, { status: 404 });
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
  if (!puedeVer(grupo, perfil)) return NextResponse.json({ error: "Este video es parte de un plan" }, { status: 403 });
  const [url] = await admin
    .storage()
    .bucket(BUCKET)
    .file(`medios-2027-pago/${id}.mp4`)
    .getSignedUrl({ action: "read", expires: Date.now() + 6 * 3600 * 1000 });
  return NextResponse.json({ url }, { headers: { "Cache-Control": "private, no-store" } });
}
