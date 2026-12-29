import { PAGOS_ACTIVOS } from "@/config/lanzamiento";
import { NextRequest, NextResponse } from "next/server";
import { getStripeClient } from "@/backend/payments/stripe";
import { db } from "@/backend/firebase/admin";

const PRODUCCION = process.env.VERCEL_ENV === "production";
const falla = (detalle: string, status: number) =>
  NextResponse.json({ error: "No se pudo abrir el pago", ...(PRODUCCION ? {} : { detalle }) }, { status });

const PRECIO = 47;
/** Con el enlace de alguien que recomienda, el amigo tiene $10 de descuento (lo que dice la web). */
const DESCUENTO_REFERIDO = 10;

/**
 * Pago de Hazlo tú. El webhook de siempre lee item_ids ("plan-hazlo-tu") y abre purchased_plan_hazlo_tu
 * (Mis programas y el libro de regalo). Sin cuenta, queda en pendingPurchases y se aplica al crearla con el mismo correo.
 * Se enciende con NEXT_PUBLIC_PAGOS_LIBRO=1, igual que el libro (en la vista previa, solo con clave sk_test_).
 */
export async function POST(req: NextRequest) {
  if (!PAGOS_ACTIVOS) return falla("Los pagos están apagados en este despliegue", 503);
  const stripe = getStripeClient();
  if (!stripe) return falla("Falta la clave de Stripe en este despliegue", 503);

  const body = await req.json().catch(() => ({}));
  const ref = typeof body?.ref === "string" ? body.ref.toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 40) : "";
  let referidoValido = "";
  if (ref && db) {
    try {
      const d = await db.collection("referral_codes").doc(ref).get();
      if (d.exists) referidoValido = ref;
    } catch {
      /* sin descuento si no se puede comprobar */
    }
  }
  const precio = PRECIO - (referidoValido ? DESCUENTO_REFERIDO : 0);
  const origen = req.nextUrl.origin;
  let session;
  try {
    session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "es",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(precio * 100),
            product_data: {
              name: "Hazlo tú: todo el proceso de tu visa F-1 en video",
              description: referidoValido ? "Incluye $10 de descuento por recomendación. De regalo: el libro digital." : "De regalo: el libro digital y el plan de 30 días imprimible.",
              metadata: { item_id: "plan-hazlo-tu" },
            },
          },
        },
      ],
      metadata: {
        item_ids: "plan-hazlo-tu",
        product_id: "plan-hazlo-tu",
        ...(referidoValido ? { referido: referidoValido } : {}),
      },
      custom_text: { submit: { message: "Al pagar, en unos segundos te llevamos a la página para entrar a tu portal. No cierres esta ventana." } },
      success_url: `${origen}/hazlo-tu/gracias?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origen}/#planes`,
    });
  } catch (e: any) {
    const msg = String(e?.message || e).replace(/(sk|rk|pk)_(test|live)_[A-Za-z0-9*]+/g, "[clave]");
    return falla(`Stripe rechazó la solicitud: ${msg}`, 502);
  }
  if (!session.url) return falla("Stripe no devolvió la página de pago", 500);
  return NextResponse.json({ url: session.url, descuento: Boolean(referidoValido) });
}
