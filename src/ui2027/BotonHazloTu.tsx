"use client";
import { PAGOS_ACTIVOS } from "@/config/lanzamiento";

import { useState, type CSSProperties, type ReactNode } from "react";
import AvisoFlotante from "./AvisoFlotante";
import { codigoReferido } from "./embudo";
import { medir } from "./medicion";

const ACTIVO = PAGOS_ACTIVOS;

/** "Empieza hoy" de Hazlo tú: abre el pago de Stripe. Mientras los pagos estén apagados, lleva a los planes como antes. */
export default function BotonHazloTu({ style, className, children, href }: { style?: CSSProperties; className?: string; children: ReactNode; href: string }) {
  const [ocupado, setOcupado] = useState(false);
  async function comprar(e: React.MouseEvent) {
    if (!ACTIVO) return;
    e.preventDefault();
    if (ocupado) return;
    setOcupado(true);
    try {
      const r = await fetch("/api/pagos/hazlo-tu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref: codigoReferido() }),
      });
      const d = await r.json();
      if (!r.ok || !d.url) throw new Error(d.detalle || "");
      medir("InitiateCheckout", { value: d.descuento ? 37 : 47, content_ids: ["plan-hazlo-tu"], content_name: "Hazlo tú" });
      window.location.href = d.url;
    } catch (err: any) {
      alert("No pudimos abrir el pago. Intenta de nuevo en un momento." + (err?.message ? `\n\n(Vista previa) ${err.message}` : ""));
      setOcupado(false);
    }
  }
  return (
    <>
      <a href={href} className={className} onClick={comprar} aria-busy={ocupado} style={{ ...style, opacity: ocupado ? 0.7 : 1 }}>
        {children}
      </a>
      <AvisoFlotante texto={ocupado ? "Te estamos llevando al pago seguro. Espera unos segundos…" : ""} alCerrar={() => {}} />
    </>
  );
}
