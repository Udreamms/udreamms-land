"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/** "Descargar mi libro" en la página de gracias: usa el pago recién hecho (session_id de Stripe).
 *  Sin pago en la dirección, lleva a entrar al portal, donde el libro está en Mi libro digital. */
export default function DescargaTrasPago({ style, children }: { style: CSSProperties; children: ReactNode }) {
  const [href, setHref] = useState("/crear-cuenta?mode=login&next=/portal/libro");
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("session_id");
    if (id) setHref(`/api/pagos/libro/pdf?session_id=${encodeURIComponent(id)}`);
  }, []);
  return <a href={href} style={style}>{children}</a>;
}
