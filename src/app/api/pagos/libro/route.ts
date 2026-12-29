import { PAGOS_ACTIVOS } from "@/config/lanzamiento";
import { NextRequest, NextResponse } from "next/server";
import { getStripeClient } from "@/backend/payments/stripe";

const PRODUCCION = process.env.VERCEL_ENV === "production";
/** En la vista previa el error dice la causa (sin mostrar claves); en producción, solo el mensaje general. */
const falla = (detalle: string, status: number) =>
  NextResponse.json({ error: "No se pudo abrir el pago", ...(PRODUCCION ? {} : { detalle }) }, { status });

function causaSinClave(): string {
  if (PRODUCCION) return "Falta STRIPE_SECRET_KEY";
  const k = process.env.STRIPE_SECRET_KEY_PRUEBA;
  if (!k) return "Falta STRIPE_SECRET_KEY_PRUEBA en este despliegue (¿está marcada para Preview y se reconstruyó después?)";
  return "STRIPE_SECRET_KEY_PRUEBA no es una clave de prueba: tiene que empezar con sk_test_";
}
import { getProductEntry } from "@/lib/payments/product-catalog";

/**
 * Pago del libro digital (Prepárate, $9.99) con el extra opcional de 3 simulaciones ($7).
 * Crea una sesión de Stripe Checkout; el webhook de siempre (/api/payments/stripe/webhook)
 * lee item_ids y desbloquea purchased_libro_estudiante y purchased_simulaciones_libro.
 * Si quien compra aún no tiene cuenta, queda en pendingPurchases y se aplica al crearla con el mismo correo.
 * Solo funciona con NEXT_PUBLIC_PAGOS_LIBRO=1 y la clave de Stripe (en vista previa, STRIPE_SECRET_KEY_PRUEBA con sk_test_).
 */
export async function POST(req: NextRequest) {
  if (!PAGOS_ACTIVOS) {
    return falla("Los pagos están apagados en este despliegue", 503);
  }
  const stripe = getStripeClient();
  if (!stripe) return falla(causaSinClave(), 503);

  const body = await req.json().catch(() => ({}));
  const simulaciones = body?.simulaciones === true;
  const email = typeof body?.email === "string" && body.email.includes("@") ? body.email.trim().toLowerCase() : "";
  const uid = typeof body?.uid === "string" ? body.uid.slice(0, 128) : "";
  const ref = typeof body?.ref === "string" ? body.ref.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40) : "";

  const items = ["libro-2027", ...(simulaciones ? ["simulaciones-libro"] : [])];
  const origen = req.nextUrl.origin;
  let session;
  try {
  session = await stripe.checkout.sessions.create({
    mode: "payment",
    locale: "es",
    ...(email ? { customer_email: email } : {}),
    line_items: items.map((id) => {
      const p = getProductEntry(id)!;
      return {
        quantity: 1,
        price_data: { currency: "usd", unit_amount: Math.round(p.cardPriceUsd * 100), product_data: { name: p.name, metadata: { item_id: id } } },
      };
    }),
    metadata: {
      user_id: uid,
      item_ids: items.join(","),
      product_id: items.length === 1 ? items[0] : "cart",
      billing_email: email,
      ...(ref ? { referido: ref } : {}),
    },
    custom_text: {
      submit: { message: "Al pagar, en unos segundos te llevamos a la página para descargar tu libro. No cierres esta ventana." },
    },
    success_url: `${origen}/libro/gracias?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origen}/libro#comprar`,
  });
  } catch (e: any) {
    const msg = String(e?.message || e).replace(/(sk|rk|pk)_(test|live)_[A-Za-z0-9*]+/g, "[clave]");
    return falla(`Stripe rechazó la solicitud: ${msg}`, 502);
  }
  if (!session.url) return falla("Stripe no devolvió la página de pago", 500);
  return NextResponse.json({ url: session.url });
}
