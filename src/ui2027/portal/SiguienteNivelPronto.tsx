"use client";

import { useState, type CSSProperties } from "react";
import AvisoFlotante from "@/ui2027/AvisoFlotante";

/** Pestaña "Siguiente nivel" de la barra de celular mientras está en pausa: se ve, con candado, y avisa que llega pronto. */
export default function SiguienteNivelPronto({ style }: { style: CSSProperties }) {
  const [aviso, setAviso] = useState("");
  return (
    <>
      <button type="button" onClick={() => setAviso("Siguiente nivel llega muy pronto.")} aria-label="Siguiente nivel, próximamente" style={{ ...style, background: "none", border: "none", cursor: "pointer", opacity: 0.75 }}>
        <span style={{ position: "relative", display: "inline-flex" }}>
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
          </svg>
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ position: "absolute", right: "-7px", top: "-4px", width: "12px", height: "12px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        </span>
        Siguiente nivel
      </button>
      <AvisoFlotante texto={aviso} alCerrar={() => setAviso("")} />
    </>
  );
}
