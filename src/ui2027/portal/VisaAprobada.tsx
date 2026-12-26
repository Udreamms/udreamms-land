"use client";

import { useState } from "react";
import { useSesion } from "./Sesion";

export const RUTA_VIDA = "/portal/programas/vida-en-estados-unidos";

/** Marca "¡Me aprobaron la visa!" en el servidor. Devuelve el estado para mostrar la felicitación. */
export function useMarcarVisa() {
  const { usuario, demo } = useSesion();
  const [estado, setEstado] = useState<"" | "enviando" | "listo" | "error">("");
  async function marcar() {
    if (estado === "enviando") return;
    setEstado("enviando");
    try {
      if (!demo) {
        const t = await usuario!.getIdToken();
        const r = await fetch("/api/portal/visa-aprobada", { method: "POST", headers: { Authorization: `Bearer ${t}` } });
        if (!r.ok) throw new Error();
      }
      setEstado("listo");
    } catch {
      setEstado("error");
    }
  }
  return { estado, marcar, cerrar: () => setEstado("") };
}

const caja = { width: "100%", maxWidth: "440px", background: "#FFFFFF", borderRadius: "24px", padding: "32px 28px", boxSizing: "border-box" as const, display: "flex", flexDirection: "column" as const, gap: "16px", boxShadow: "0 24px 60px rgba(42,20,24,0.25)", color: "#2A1418" };
const fondo = { position: "fixed" as const, inset: 0, zIndex: 60, background: "rgba(42,20,24,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", boxSizing: "border-box" as const, fontFamily: "Inter, system-ui, sans-serif" };

/** Ventana de felicitación después de marcar la visa aprobada. */
export function Felicidades({ alCerrar, irAVida = true }: { alCerrar: () => void; irAVida?: boolean }) {
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="felicidades-titulo" style={fondo}>
      <div style={caja}>
        <div aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center", color: "#4A111D" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
        </div>
        <h2 id="felicidades-titulo" style={{ margin: 0, fontFamily: "Jost, Helvetica, sans-serif", fontWeight: 500, fontSize: "28px", lineHeight: 1.15 }}>
          ¡Felicidades por tu <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", color: "#99182A" }}>visa!</em>
        </h2>
        <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.55, color: "#5A4448" }}>Te abrimos gratis el comienzo de Vida de estudiante.</p>
        {irAVida ? (
          <a href={RUTA_VIDA} style={{ height: "54px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>Ver Vida de estudiante</a>
        ) : (
          <button type="button" onClick={alCerrar} style={{ height: "54px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: 600, fontFamily: "inherit", cursor: "pointer" }}>Ver Vida de estudiante</button>
        )}
      </div>
    </div>
  );
}
