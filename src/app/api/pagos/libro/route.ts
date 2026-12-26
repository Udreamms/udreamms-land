import { NextRequest, NextResponse } from "next/server";
import { getStripeClient } from "@/backend/payments/stripe";
import { getProductEntry } from "@/lib/payments/product-catalog";

/**
 * Pago del libro digital (Prepárate, $9.99) con el extra opcional de 3 simulaciones ($7).
 * Crea una sesión de Stripe Checkout; el webhook de siempre (/api/payments/stripe/webhook)
 * lee item_ids y desbloquea purchased_libro_estudiante y purchased_simulaciones_libro.
 * Si quien compra aún no tiene cuenta, queda en pendingPurchases y se aplica al crearla con el mismo correo.
 * Solo funciona con NEXT_PUBLIC_PAGOS_LIBRO=1 y la clave de Stripe (en vista previa, STRIPE_SECRET_KEY_PRUEBA con sk_test_).
 */
export async function POST(req: NextRequest) {
  if (process.env.NEXT_PUBLIC_PAGOS_LIBRO !== "1") {
    return NextResponse.json({ error: "El pago del libro todavía no está activo" }, { status: 503 });
  }
  const stripe = getStripeClient();
  if (!stripe) return NextResponse.json({ error: "Stripe no está configurado" }, { status: 503 });

  const body = await req.json().catch(() => ({}));
  const simulaciones = body?.simulaciones === true;
  const email = typeof body?.email === "string" && body.email.includes("@") ? body.email.trim().toLowerCase() : "";
  const uid = typeof body?.uid === "string" ? body.uid.slice(0, 128) : "";
  const ref = typeof body?.ref === "string" ? body.ref.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40) : "";

  const items = ["libro-2027", ...(simulaciones ? ["simulaciones-libro"] : [])];
  const origen = req.nextUrl.origin;
  const session = await stripe.checkout.sessions.create({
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
    success_url: `${origen}/gracias-libro?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origen}/libro#comprar`,
  });
  if (!session.url) return NextResponse.json({ error: "No se pudo abrir el pago" }, { status: 500 });
  return NextResponse.json({ url: session.url });
}
