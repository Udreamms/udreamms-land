import { NextRequest, NextResponse } from "next/server";
import { sesionDe } from "@/backend/portal/acceso";
import { db } from "@/backend/firebase/admin";
import { getStripeClient, resolveItemIdsFromCheckoutSessionAsync } from "@/backend/payments/stripe";
import { PURCHASE_FIELD_BY_ITEM, unlockPurchasesByUserId } from "@/backend/payments/unlock-purchase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Respaldo del webhook: busca en Stripe los pagos completos hechos con el correo de la sesión
 * y abre en la cuenta lo que se compró. Sirve si el aviso de Stripe no llegó o llegó antes
 * de que existiera la cuenta.
 */
export async function POST(req: NextRequest) {
  const s = await sesionDe(req);
  if (!s?.email) return NextResponse.json({ error: "Sin sesión" }, { status: 401 });
  const stripe = getStripeClient();
  if (!stripe) return NextResponse.json({ aplicados: [] });
  try {
    const lista = await stripe.checkout.sessions.list({ customer_details: { email: s.email }, status: "complete", limit: 20 });
    const perfil = (await db?.collection("users").doc(s.uid).get())?.data() || {};
    const aplicados = new Set<string>();
    for (const sesion of lista.data) {
      if (sesion.payment_status !== "paid") continue;
      const items = (await resolveItemIdsFromCheckoutSessionAsync(sesion)).filter(
        (i) => PURCHASE_FIELD_BY_ITEM[i] && !perfil[PURCHASE_FIELD_BY_ITEM[i]] && !aplicados.has(i),
      );
      if (!items.length) continue;
      await unlockPurchasesByUserId(s.uid, items, { type: "stripe", referenceId: sesion.id });
      items.forEach((i) => aplicados.add(i));
    }
    return NextResponse.json({ aplicados: [...aplicados] });
  } catch (e: any) {
    console.error("[Sincronizar compras]", e?.message || e);
    return NextResponse.json({ aplicados: [], error: "stripe" });
  }
}
