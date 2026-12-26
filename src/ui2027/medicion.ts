"use client";

import { sendMetaEvent } from "@/lib/meta-events";

/**
 * Eventos para la campaña de anuncios (Meta Pixel + API de Conversiones y Google Analytics 4).
 * Solo se envían en producción (udreamms.com); en la vista previa se escriben en la consola para revisarlos.
 */
const PRODUCCION = process.env.NEXT_PUBLIC_VERCEL_ENV === "production";

const GA: Record<string, string> = { InitiateCheckout: "begin_checkout", Purchase: "purchase", Lead: "generate_lead", Schedule: "schedule" };

export function medir(evento: "InitiateCheckout" | "Purchase" | "Lead" | "Schedule", datos: { value?: number; currency?: string; content_name?: string; content_ids?: string[] } = {}, idEvento?: string) {
  const d = { currency: "USD", ...datos };
  if (!PRODUCCION) {
    console.info("[Medición, vista previa: no se envía]", evento, d, idEvento || "");
    return;
  }
  try {
    void sendMetaEvent(evento, d, {}, undefined, idEvento);
    const gtag = (window as any).gtag;
    if (typeof gtag === "function") {
      gtag("event", GA[evento], {
        currency: d.currency,
        value: d.value,
        ...(idEvento ? { transaction_id: idEvento } : {}),
        items: (d.content_ids || []).map((id) => ({ item_id: id, item_name: d.content_name })),
      });
    }
  } catch {
    /* la medición nunca debe romper la página */
  }
}

/** En la página de gracias: confirma el pago con el servidor y cuenta la compra una sola vez por pago. */
export async function medirCompra() {
  try {
    const id = new URLSearchParams(window.location.search).get("session_id") || "";
    if (!id || sessionStorage.getItem(`medida_${id}`)) return;
    const r = await fetch(`/api/pagos/resumen?session_id=${encodeURIComponent(id)}`);
    if (!r.ok) return;
    const p = await r.json();
    if (!p.pagado) return;
    sessionStorage.setItem(`medida_${id}`, "1");
    medir("Purchase", { value: p.total, currency: p.moneda, content_ids: p.items, content_name: p.items.join(", ") }, id);
  } catch {
    /* sin medición */
  }
}
