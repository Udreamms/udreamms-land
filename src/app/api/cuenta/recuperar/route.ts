import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/backend/firebase/admin";
import { enviarCorreoClave } from "@/backend/correo/clave";

/**
 * Envía el correo para crear una nueva contraseña con enlace a /nueva-clave.
 * Si Resend aún no está configurado responde { usarFirebase: true } y la página
 * usa el correo normal de Firebase (el mismo que recibe el sitio actual).
 * Nunca dice si el correo tiene cuenta o no.
 */
export async function POST(req: NextRequest) {
  const { correo } = await req.json().catch(() => ({}));
  const email = String(correo || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "correo" }, { status: 400 });
  if (!process.env.RESEND_API_KEY || !auth) return NextResponse.json({ usarFirebase: true });
  try {
    const enlaceFirebase = await auth.generatePasswordResetLink(email);
    const codigo = new URL(enlaceFirebase).searchParams.get("oobCode");
    if (!codigo) return NextResponse.json({ usarFirebase: true });
    const r = await enviarCorreoClave({ para: email, enlace: `${req.nextUrl.origin}/nueva-clave?codigo=${encodeURIComponent(codigo)}` });
    return NextResponse.json(r.enviado ? { ok: true } : { usarFirebase: true });
  } catch (e: any) {
    if (e?.code === "auth/user-not-found" || e?.errorInfo?.code === "auth/user-not-found") return NextResponse.json({ ok: true });
    console.error("[Recuperar clave]", e?.code || e);
    return NextResponse.json({ usarFirebase: true });
  }
}
