"use client";
import { PAGOS_ACTIVOS } from "@/config/lanzamiento";

import { medir } from "./medicion";
import AvisoFlotante from "./AvisoFlotante";
import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { codigoReferido } from "./embudo";

/* Casilla "Agrega al pagar: 3 simulaciones" compartida por todos los botones "Quiero mi libro" de la página. */
let conSimulaciones = false;
const oyentes = new Set<() => void>();
const suscribir = (f: () => void) => (oyentes.add(f), () => void oyentes.delete(f));
const leer = () => conSimulaciones;
function cambiar(v: boolean) {
  conSimulaciones = v;
  oyentes.forEach((f) => f());
}
const useSimulaciones = () => useSyncExternalStore(suscribir, leer, () => false);

/** Caja del tablero, ahora marcable. `tam` y `radio` copian las medidas del diseño. */
export function CasillaSimulaciones({ style, tam, radio, children }: { style: CSSProperties; tam: number; radio: number; children: ReactNode }) {
  const marcada = useSimulaciones();
  return (
    <label style={{ ...style, position: "relative", cursor: "pointer" }}>
      <input type="checkbox" checked={marcada} onChange={(e) => cambiar(e.target.checked)} style={{ position: "absolute", opacity: 0, width: 1, height: 1 }} />
      <span aria-hidden="true" style={{ width: `${tam}px`, height: `${tam}px`, borderRadius: `${radio}px`, border: "2px solid #4A111D", background: marcada ? "#4A111D" : "transparent", flex: "none", marginTop: "2px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {marcada && (
          <svg width={tam - 8} height={tam - 8} viewBox="0 0 24 24" fill="none" stroke="#FBF6F4" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        )}
      </span>
      {children}
    </label>
  );
}

const ACTIVO = PAGOS_ACTIVOS;

/** "Quiero mi libro · $9.99": abre el pago de Stripe (con las simulaciones si se marcó la casilla).
 *  Mientras el pago no esté activo, lleva a la sección de compra como hasta ahora. */
export function BotonLibro({ style, children }: { style: CSSProperties; children: ReactNode }) {
  const [ocupado, setOcupado] = useState(false);
  async function comprar(e: React.MouseEvent) {
    if (!ACTIVO) return;
    e.preventDefault();
    if (ocupado) return;
    setOcupado(true);
    try {
      const r = await fetch("/api/pagos/libro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ simulaciones: leer(), ref: codigoReferido() }),
      });
      const d = await r.json();
      if (!r.ok || !d.url) throw new Error(d.detalle || "");
      const conSimulaciones = leer();
      medir("InitiateCheckout", { value: conSimulaciones ? 16.99 : 9.99, content_ids: ["libro-2027", ...(conSimulaciones ? ["simulaciones-libro"] : [])], content_name: "Libro digital" });
      window.location.href = d.url;
    } catch (e: any) {
      // En la vista previa, el servidor manda la causa en "detalle" para poder corregirla.
      alert("No pudimos abrir el pago. Intenta de nuevo en un momento." + (e?.message ? `\n\n(Vista previa) ${e.message}` : ""));
      setOcupado(false);
    }
  }
  return (
    <>
      <a href="#comprar" onClick={comprar} aria-busy={ocupado} style={{ ...style, opacity: ocupado ? 0.7 : 1 }}>
        {children}
      </a>
      <AvisoFlotante texto={ocupado ? "Te estamos llevando al pago seguro. Espera unos segundos…" : ""} alCerrar={() => {}} />
    </>
  );
}
