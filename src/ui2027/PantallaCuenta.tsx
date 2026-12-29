"use client";

import type { CSSProperties, ReactNode } from "react";

/** Marco de las páginas de cuenta (recuperar y crear nueva contraseña), con el estilo 2027. */
export default function PantallaCuenta({ children }: { children: ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px", display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 20px 64px", boxSizing: "border-box" }}>
      <a href="/" aria-label="Udreamms, ir al inicio" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "12px", color: "#4A111D", marginBottom: "48px" }}>
        <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "40px", height: "40px", flex: "none" }}>
          <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#4A111D" strokeWidth="20" strokeLinecap="round" />
          <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
        </svg>
        <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: 500, fontSize: "18px", letterSpacing: "0.28em", lineHeight: 1 }}>UDREAMMS</span>
      </a>
      <div style={{ width: "100%", maxWidth: "460px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "36px 32px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "20px", boxShadow: "0 18px 40px rgba(74,17,29,0.06)" }}>
        {children}
      </div>
    </div>
  );
}

export const estilos: Record<string, CSSProperties> = {
  titulo: { fontFamily: "Jost, Helvetica, sans-serif", fontWeight: 500, fontSize: "30px", lineHeight: 1.1, margin: 0 },
  texto: { fontSize: "15px", lineHeight: 1.55, color: "#5A4448", margin: 0 },
  etiqueta: { display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: 600, color: "#2A1418" },
  campo: { height: "52px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" },
  boton: { height: "54px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: 600, fontFamily: "inherit", cursor: "pointer" },
  botonSecundario: { height: "54px", border: "1.5px solid #4A111D", borderRadius: "999px", background: "transparent", color: "#4A111D", fontSize: "16px", fontWeight: 600, fontFamily: "inherit", cursor: "pointer" },
  enlace: { fontSize: "14px", fontWeight: 600, color: "#4A111D", textDecoration: "none", textAlign: "center" },
  error: { fontSize: "14px", lineHeight: 1.5, color: "#A0182F", background: "#FBEAEC", borderRadius: "12px", padding: "12px 14px", margin: 0 },
  icono: { width: "56px", height: "56px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center", color: "#4A111D" },
};
