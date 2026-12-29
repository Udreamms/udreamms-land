import { NextResponse } from "next/server";
import { CORREO_ACTIVO, PAGOS_ACTIVOS } from "@/config/lanzamiento";
import { admin } from "@/backend/firebase/admin";
import { stripeSecretKey } from "@/backend/payments/stripe";

export const dynamic = "force-dynamic";

/** Estado de las conexiones del servidor, sin mostrar ninguna clave. Sirve para comprobar las variables de Vercel. */
export async function GET() {
  // Solo en la vista previa: en producción no se muestra.
  if (process.env.VERCEL_ENV === "production") return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  const k = stripeSecretKey() || "";
  return NextResponse.json(
    {
      entorno: process.env.VERCEL_ENV || "local",
      firebaseAdmin: admin.apps.length > 0,
      firebaseVariables: process.env.VERCEL_ENV === "production" ? "de siempre" : "_PRUEBA",
      firebasePruebaCompletas: Boolean(process.env.FIREBASE_PROJECT_ID_PRUEBA && process.env.FIREBASE_CLIENT_EMAIL_PRUEBA && process.env.FIREBASE_PRIVATE_KEY_PRUEBA),
      correosDePrueba: (process.env.PRUEBA_CORREOS || "").split(",").filter((c) => c.trim()).length,
      stripe: k.startsWith("sk_test_") ? "prueba" : k.startsWith("sk_live_") || k.startsWith("rk_live_") ? "real" : k ? "otra" : "falta",
      webhookStripe: Boolean(process.env.VERCEL_ENV === "production" ? process.env.STRIPE_WEBHOOK_SECRET : process.env.STRIPE_WEBHOOK_SECRET_PRUEBA),
      pagosEncendidos: PAGOS_ACTIVOS,
      correoPrometido: CORREO_ACTIVO,
      correoResend: Boolean(process.env.RESEND_API_KEY),
      metaServidor: Boolean(process.env.META_CAPI_ACCESS_TOKEN),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
