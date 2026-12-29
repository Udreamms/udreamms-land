import { NextRequest, NextResponse } from 'next/server';
import { esSesionDeUdreamms, getStripeClient, resolveItemIdsFromCheckoutSessionAsync, stripeWebhookSecret } from '@/backend/payments/stripe';
import { unlockPurchasesByEmail } from '@/backend/payments/unlock-purchase';
import { PRODUCT_CATALOG } from '@/lib/payments/product-catalog';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const stripe = getStripeClient();
  const webhookSecret = stripeWebhookSecret();

  if (!stripe || !webhookSecret) {
    return NextResponse.json({ error: 'Stripe webhook is not configured' }, { status: 503 });
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 });
  }

  let event;
  try {
    const body = await request.text();
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Invalid webhook signature';
    console.error('[Stripe Webhook] Signature verification failed:', message);
    return NextResponse.json({ error: message }, { status: 400 });
  }

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const email =
        session.customer_details?.email ||
        session.metadata?.billing_email ||
        session.customer_email ||
        '';

      // La cuenta de Stripe es compartida con otros negocios: sus pagos no se tocan aquí.
      if (!esSesionDeUdreamms(session)) {
        return NextResponse.json({ received: true, otroNegocio: true });
      }

      const itemIds = await resolveItemIdsFromCheckoutSessionAsync(session);
      const userId = session.metadata?.user_id || '';

      // Vista previa: solo se aplican compras de prueba a los correos de PRUEBA_CORREOS (nunca a cuentas de clientes).
      const { compraPermitida } = await import('@/backend/payments/pruebas');
      if (!compraPermitida(email)) {
        console.warn(`[Stripe Webhook] Vista previa: compra de ${email || 'sin correo'} no aplicada (no está en PRUEBA_CORREOS)`);
        return NextResponse.json({ received: true, aplicada: false });
      }

      console.log(`[Stripe Webhook] Received checkout.session.completed: userId=${userId}, email=${email}, session=${session.id}, items=${itemIds.join(',')}`);

      if (userId && itemIds.length > 0) {
        const { unlockPurchasesByUserId } = await import('@/backend/payments/unlock-purchase');
        await unlockPurchasesByUserId(userId, itemIds, {
          type: 'stripe',
          referenceId: session.id,
        });
      }

      if (email && itemIds.length > 0) {
        await unlockPurchasesByEmail(email, itemIds, {
          type: 'stripe',
          referenceId: session.id,
        });
      } else if (!userId) {
        console.warn(`[Stripe Webhook] Could not unlock: email=${email}, itemIds=${JSON.stringify(itemIds)}`);
      }

      // Afiliados: si la compra llegó con un enlace, queda la comisión "en espera". Nunca corta el webhook.
      try {
        const { registrarCompraAfiliado } = await import('@/backend/afiliados/comisiones');
        await registrarCompraAfiliado({
          stripeSession: session.id,
          paymentIntent: typeof session.payment_intent === 'string' ? session.payment_intent : undefined,
          userId,
          email,
          itemIds,
          codigoEnPago: session.metadata?.referido,
          fecha: session.created * 1000,
          prueba: !session.livemode,
        });
      } catch (e) {
        console.error('[Stripe Webhook] Afiliados:', e);
      }

      // Hazlo tú 2027: correo con el enlace para entrar al portal.
      if (email && itemIds.includes('plan-hazlo-tu')) {
        const { enviarCorreoHazloTu } = await import('@/backend/correo/hazloTu');
        await enviarCorreoHazloTu({ para: email, origen: request.nextUrl.origin, idPago: session.id });
      }

      // Libro 2027: correo con el enlace para crear la cuenta o entrar y abrir Mi libro digital.
      if (email && itemIds.includes('libro-2027')) {
        const { enviarCorreoLibro } = await import('@/backend/correo/libro');
        await enviarCorreoLibro({
          para: email,
          origen: request.nextUrl.origin,
          idPago: session.id,
          conSimulaciones: itemIds.includes('simulaciones-libro'),
        });
      }
    }

    // Afiliados: un reembolso total cancela la comisión (o la deja "a descontar" si ya se pagó). Nunca corta el webhook.
    if (event.type === 'charge.refunded') {
      try {
        const charge = event.data.object;
        const { registrarReembolsoAfiliado } = await import('@/backend/afiliados/comisiones');
        await registrarReembolsoAfiliado({
          paymentIntent: typeof charge.payment_intent === 'string' ? charge.payment_intent : undefined,
          total: Boolean(charge.refunded),
          prueba: !charge.livemode,
        });
      } catch (e) {
        console.error('[Stripe Webhook] Afiliados (reembolso):', e);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Webhook handler failed';
    console.error('[Stripe Webhook] Handler error:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
