"use client";

import SiguienteNivelPronto from "@/ui2027/portal/SiguienteNivelPronto";
import { rutaVisible } from "@/config/interruptores";
import { Inicial } from "@/ui2027/portal/Sesion";

/**
 * Encabezado y barra de íconos de celular, copiados del tablero Inicio-celular.
 * Se usan en las páginas de la plataforma que solo tienen tablero de escritorio:
 * en celular se oculta el menú lateral del tablero y se muestran estos.
 */

export type Seccion = "inicio" | "proceso" | "programas" | "siguiente" | null;

export function EncabezadoCelular() {
  return (
        <header style={{ position: "sticky", top: "0", zIndex: "5", background: "#FBF6F4", display: "flex", alignItems: "center", gap: "10px", padding: "14px 20px", borderBottom: "1px solid #EBD9D6" }}>
          <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "30px", height: "30px", flex: "none" }}>
            <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#4A111D" strokeWidth="20" strokeLinecap="round" />
            <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
          </svg>
          <span style={{ fontSize: "15px", fontWeight: "500", letterSpacing: "0.24em", color: "#4A111D" }}>
            UDREAMMS
          </span>
          <a href="/portal/perfil" aria-label="Mi perfil" style={{ marginLeft: "auto", width: "34px", height: "34px", borderRadius: "50%", background: "#4A111D", border: "2px solid #F8CCD7", color: "#FBF6F4", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "13px", boxSizing: "border-box" }}>
            <Inicial />
          </a>
        </header>
  );
}

export function BarraCelular({ activa }: { activa: Seccion }) {
  return (
        <nav aria-label="Menú principal" style={{ position: "sticky", bottom: "0", zIndex: "5", display: "flex", background: "#4A111D", borderTop: "1px solid rgba(251,246,244,0.12)", paddingBottom: "14px" }}>
          <a href={"/portal"} aria-label="Inicio" aria-current={activa === "inicio" ? "page" : undefined} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: activa === "inicio" ? "#F8CCD7" : "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: activa === "inicio" ? "700" : "500", textAlign: "center", lineHeight: "1.1" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
            </svg>
            Inicio
          </a>
          <a href={"/portal/mi-proceso"} aria-label="Mi proceso" aria-current={activa === "proceso" ? "page" : undefined} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: activa === "proceso" ? "#F8CCD7" : "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: activa === "proceso" ? "700" : "500", textAlign: "center", lineHeight: "1.1" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 4h6l1 2h3v15H5V6h3z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            Mi proceso
          </a>
          <a href={"/portal/programas/proceso-de-visa"} aria-label="Programas" aria-current={activa === "programas" ? "page" : undefined} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: activa === "programas" ? "#F8CCD7" : "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: activa === "programas" ? "700" : "500", textAlign: "center", lineHeight: "1.1" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M10 9l5 3-5 3z" />
            </svg>
            Programas
          </a>
          {rutaVisible("/portal/siguiente-nivel") ? (
            <a href={"/portal/siguiente-nivel"} aria-label="Siguiente nivel" aria-current={activa === "siguiente" ? "page" : undefined} style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: activa === "siguiente" ? "#F8CCD7" : "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: activa === "siguiente" ? "700" : "500", textAlign: "center", lineHeight: "1.1" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
              </svg>
              Siguiente nivel
            </a>
          ) : <SiguienteNivelPronto style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: activa === "siguiente" ? "#F8CCD7" : "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: activa === "siguiente" ? "700" : "500", textAlign: "center", lineHeight: "1.1" }} />}
        </nav>
  );
}
