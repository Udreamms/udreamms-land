import { NextRequest, NextResponse } from "next/server";
import { getStripeClient } from "@/backend/payments/stripe";

export const dynamic = "force-dynamic";

/** Monto y productos de un pago de Stripe (sin datos personales), para medir la compra en la página de gracias. */
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("session_id") || "";
  const stripe = getStripeClient();
  if (!stripe || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(id)) return NextResponse.json({ pagado: false }, { status: 400 });
  try {
    const s = await stripe.checkout.sessions.retrieve(id);
    const items = String(s.metadata?.item_ids || "").split(",").filter(Boolean);
    return NextResponse.json(
      { pagado: s.payment_status === "paid", total: (s.amount_total || 0) / 100, moneda: (s.currency || "usd").toUpperCase(), items },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch {
    return NextResponse.json({ pagado: false }, { status: 404 });
  }
}
