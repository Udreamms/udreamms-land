"use client";

import { sendMetaEvent } from "@/lib/meta-events";

/**
 * Eventos para la campaña de anuncios (Meta Pixel + API de Conversiones y Google Analytics 4).
 * Solo se envían en producción (udreamms.com); en la vista previa se escriben en la consola para revisarlos.
 */
const PRODUCCION = process.env.NEXT_PUBLIC_VERCEL_ENV === "production";

const GA: Record<string, string> = { InitiateCheckout: "begin_checkout", Purchase: "purchase", Lead: "generate_lead", Schedule: "schedule" };

/** Código de prueba del Administrador de eventos de Meta (?test_event_code=TEST123 en la dirección). Con él también se envía desde la vista previa. */
function codigoPrueba(): string | undefined {
  try {
    const q = new URLSearchParams(window.location.search).get("test_event_code");
    if (q) sessionStorage.setItem("meta_test_event_code", q.replace(/[^A-Za-z0-9]/g, "").slice(0, 20));
    return sessionStorage.getItem("meta_test_event_code") || undefined;
  } catch {
    return undefined;
  }
}

export function medir(evento: "InitiateCheckout" | "Purchase" | "Lead" | "Schedule", datos: { value?: number; currency?: string; content_name?: string; content_ids?: string[] } = {}, idEvento?: string) {
  const d = { currency: "USD", ...datos };
  const prueba = typeof window !== "undefined" ? codigoPrueba() : undefined;
  if (!PRODUCCION && !prueba) {
    console.info("[Medición, vista previa: no se envía]", evento, d, idEvento || "");
    return;
  }
  try {
    void sendMetaEvent(evento, d, {}, prueba, idEvento);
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
