import { NextRequest, NextResponse } from "next/server";
import { sesionDe } from "@/backend/portal/acceso";
import { compraPermitida } from "@/backend/payments/pruebas";
import { db } from "@/backend/firebase/admin";
import { getStripeClient, resolveItemIdsFromCheckoutSessionAsync } from "@/backend/payments/stripe";
import { registrarCompraAfiliado } from "@/backend/afiliados/comisiones";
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
  if (!stripe || !compraPermitida(s.email)) return NextResponse.json({ aplicados: [] });
  try {
    const lista = await stripe.checkout.sessions.list({ customer_details: { email: s.email }, status: "complete", limit: 20 });
    const perfil = (await db?.collection("users").doc(s.uid).get())?.data() || {};
    const aplicados = new Set<string>();
    for (const sesion of lista.data) {
      if (sesion.payment_status !== "paid") continue;
      const todos = await resolveItemIdsFromCheckoutSessionAsync(sesion);
      // Comisión de afiliado (no se duplica si el webhook ya la registró).
      await registrarCompraAfiliado({
        stripeSession: sesion.id,
        paymentIntent: typeof sesion.payment_intent === "string" ? sesion.payment_intent : undefined,
        userId: s.uid,
        email: s.email,
        itemIds: todos,
        codigoEnPago: sesion.metadata?.referido,
        fecha: sesion.created * 1000,
        prueba: !sesion.livemode,
      }).catch((e) => console.error("[Sincronizar compras] afiliado", e?.message || e));
      const items = todos.filter(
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
