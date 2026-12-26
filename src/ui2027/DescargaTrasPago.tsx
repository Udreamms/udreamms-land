"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { medirCompra } from "./medicion";

/** "Descargar mi libro" en la página de gracias: usa el pago recién hecho (session_id de Stripe).
 *  Sin pago en la dirección, lleva a entrar al portal, donde el libro está en Mi libro digital. */
export default function DescargaTrasPago({ style, children, archivo = "libro" }: { style: CSSProperties; children: ReactNode; archivo?: "libro" | "plan" }) {
  const [href, setHref] = useState(`/crear-cuenta?mode=login&next=${encodeURIComponent(archivo === "plan" ? "/portal/libro?descargar=plan" : "/portal/libro")}`);
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("session_id");
    if (id && archivo === "libro") void medirCompra();
    if (id) setHref(`/api/pagos/libro/pdf?session_id=${encodeURIComponent(id)}${archivo === "plan" ? "&archivo=plan" : ""}`);
  }, [archivo]);
  return <a href={href} style={style}>{children}</a>;
}
