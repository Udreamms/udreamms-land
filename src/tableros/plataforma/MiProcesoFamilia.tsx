"use client";

import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { rutaVisible } from "@/config/interruptores";
import "./MiProcesoFamilia.css";

export default function MiProcesoFamilia() {
  return (
    <div className="dc-MiProcesoFamilia">
      <div style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "#FBF6F4", fontFamily: "Jost, Helvetica, sans-serif", color: "#2A1418" }}>
        <aside style={{ flex: "1 1 248px", maxWidth: "280px", background: "#2A1418", color: "#FBF6F4", padding: "28px 18px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 10px" }}>
            <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "34px", height: "34px", flex: "none" }}>
              <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
              <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
            </svg>
            <span style={{ fontWeight: "500", fontSize: "15px", letterSpacing: "0.26em" }}>
              UDREAMMS
            </span>
          </div>
          <nav aria-label="Menú principal" style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "16px", fontWeight: "500" }}>
            {" "}
            <a href={"/portal"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
              </svg>
              Inicio
            </a>
            {" "}
            <a href={"/portal/mi-proceso"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", background: "#4A111D", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 4h6l1 2h3v15H5V6h3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              Mi proceso
            </a>
            {" "}
            <a href={"/portal/programas/proceso-de-visa"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M10 9l5 3-5 3z" />
              </svg>
              Mis programas
            </a>
            {" "}
            <a href={"/portal/libro"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
                <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
                <path d="M9 8h7" />
              </svg>
              Mi libro digital
            </a>
            {" "}
            {rutaVisible("/portal/siguiente-nivel") && (
              <a href={"/portal/siguiente-nivel"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
                </svg>
                Siguiente nivel
              </a>
            )}
            {" "}
            <a href={"/portal/recomienda"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
                <path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1zM12 7c1.5-3 5-3 5-1s-3 1-5 1z" />
              </svg>
              Recomienda y gana
            </a>
            {" "}
            <a href={"/portal/contacto"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
              </svg>
              Contáctanos
            </a>
            {" "}
          </nav>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {" "}
            <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#C79AA2", padding: "0 14px 6px" }}>
              PRÓXIMAMENTE
            </span>
            {" "}
            <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", fontSize: "15px", color: "#E9CFD3" }}>
              Udreamms+
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="#C79AA2" strokeWidth="2" strokeLinecap="round">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
            {!rutaVisible("/portal/siguiente-nivel") && (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", fontSize: "15px", color: "#E9CFD3" }}>
                Siguiente nivel
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="#C79AA2" strokeWidth="2" strokeLinecap="round">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
            )}
            {!rutaVisible("/portal/programas/vida-en-estados-unidos") && (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", fontSize: "15px", color: "#E9CFD3" }}>
                Vida de estudiante
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="#C79AA2" strokeWidth="2" strokeLinecap="round">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
            )}
            {" "}
          </div>
          <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "12px", padding: "14px", borderTop: "1px solid rgba(251,246,244,0.14)" }}>
            {" "}
            <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#4A111D", border: "2px solid #F8CCD7", boxSizing: "border-box", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "14px" }}>
              <Inicial />
            </span>
            {" "}
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "15px", fontWeight: "500" }}>
                <Nombre />
              </span>
              <a href={"/portal/perfil"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                Mi perfil
              </a>
              <a href={"/portal/recomienda"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7" }}>
                Mi enlace de referido
              </a>
            </span>
            {" "}
          </div>
        </aside>
        <main style={{ flex: "999 1 640px", minWidth: "0", padding: "40px 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px", maxWidth: "1100px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <h1 style={{ margin: "0", fontSize: "40px", fontWeight: "500", lineHeight: "1.1" }}>
              {"Mi "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                proceso
              </em>
            </h1>
            {" "}
            <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", color: "#5A4448" }}>
              Expediente familiar · Visa de estudiante F-1 · Plan Esencial
            </span>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 18px" }}>
              <div style={{ display: "flex", gap: "5px" }}>
                <span style={{ width: "26px", height: "6px", borderRadius: "6px", background: "#4A111D" }}></span>
                <span style={{ width: "26px", height: "6px", borderRadius: "6px", background: "#4A111D" }}></span>
                <span style={{ width: "26px", height: "6px", borderRadius: "6px", background: "#4A111D" }}></span>
                <span style={{ width: "26px", height: "6px", borderRadius: "6px", background: "#F8CCD7" }}></span>
                <span style={{ width: "26px", height: "6px", borderRadius: "6px", background: "#EBD9D6" }}></span>
                <span style={{ width: "26px", height: "6px", borderRadius: "6px", background: "#EBD9D6" }}></span>
                <span style={{ width: "26px", height: "6px", borderRadius: "6px", background: "#EBD9D6" }}></span>
                <span style={{ width: "26px", height: "6px", borderRadius: "6px", background: "#EBD9D6" }}></span>
                <span style={{ width: "26px", height: "6px", borderRadius: "6px", background: "#EBD9D6" }}></span>
              </div>
              {" "}
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#5A4448" }}>
                {"Paso 4 de 9 · "}
                <strong style={{ color: "#2A1418", fontWeight: "600" }}>
                  Preparación de documentos
                </strong>
              </span>
              {" "}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#5A4448" }}>
              ¿DE QUIÉN SON LOS DATOS?
            </span>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
              {" "}
              <a href={"/portal/mi-proceso"} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "7px 18px 7px 7px", borderRadius: "999px", background: "#FFFFFF", border: "1.5px solid #4A111D" }}>
                <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#4A111D", color: "#FBF6F4", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "500", fontSize: "12px" }}>
                  <Inicial />
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.15" }}>
                  <span style={{ fontSize: "15px", fontWeight: "600" }}>
                    <Nombre />
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448" }}>
                    Titular · 5 de 13
                  </span>
                </span>
              </a>
              <a href={"/portal/mi-proceso"} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "7px 18px 7px 7px", borderRadius: "999px", background: "transparent", border: "1.5px solid #EBD9D6" }}>
                <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#F8CCD7", color: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "500", fontSize: "12px" }}>
                  M
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.15" }}>
                  <span style={{ fontSize: "15px", fontWeight: "500" }}>
                    María
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448" }}>
                    Cónyuge · 0 de 12
                  </span>
                </span>
              </a>
              <a href={"#"} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "7px 18px 7px 7px", borderRadius: "999px", background: "transparent", border: "1.5px solid #EBD9D6" }}>
                <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#F6E6E3", color: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "500", fontSize: "12px" }}>
                  S
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.15" }}>
                  <span style={{ fontSize: "15px", fontWeight: "500" }}>
                    Sofía
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448" }}>
                    Hija · 0 de 12
                  </span>
                </span>
              </a>
              {" "}
              <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", padding: "10px 16px", borderRadius: "999px", border: "1.5px dashed #C79AA2" }}>
                + Agregar familiar
              </a>
              {" "}
            </div>
          </div>
          <div style={{ background: "#4A111D", color: "#FBF6F4", borderRadius: "20px", padding: "20px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px" }}>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7", flex: "none" }}>
              ACCIÓN REQUERIDA
            </span>
            {" "}
            <span style={{ flex: "1 1 280px", fontSize: "18px", fontWeight: "500" }}>
              Corrige tu estado de cuenta: falta el mes de octubre.
            </span>
            {" "}
            <a href={"#"} style={{ background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "15px", padding: "12px 22px", borderRadius: "999px", flex: "none" }}>
              Subir de nuevo
            </a>
            {" "}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
              <h2 style={{ margin: "0", fontSize: "24px", fontWeight: "500" }}>
                {"Tus "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                  documentos
                </em>
              </h2>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                4 de 9 listos
              </span>
            </div>
            <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448", lineHeight: "1.5" }}>
              Sube cada documento en PDF o foto nítida. El pasaporte debe estar vigente por al menos 6 meses más y el estado de cuenta debe ser de los últimos 3 meses.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(168px, 1fr))", gap: "14px" }}>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 12px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ height: "124px", borderRadius: "14px", background: "#FBF6F4", border: "1px solid #EBD9D6", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 120 90" aria-hidden="true" style={{ width: "96px", height: "72px" }}>
                    <rect x="30" y="6" width="60" height="78" rx="4" fill="#FFFFFF" stroke="#E9CFD3" />
                    <rect x="38" y="16" width="30" height="4" rx="2" fill="#C79AA2" />
                    <rect x="38" y="28" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="36" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="44" width="36" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="56" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="64" width="28" height="3" rx="1.5" fill="#EBD9D6" />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "0 4px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                    Formulario I-20
                  </span>
                  <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", borderRadius: "999px", padding: "5px 10px", background: "#4A111D", color: "#FBF6F4" }}>
                    ✓ Aprobado
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", padding: "0 4px", marginTop: "auto" }}>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    Ver
                  </a>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
                    </svg>
                    Cambiar
                  </a>
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 12px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ height: "124px", borderRadius: "14px", background: "#FBF6F4", border: "1px solid #EBD9D6", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 120 90" aria-hidden="true" style={{ width: "96px", height: "72px" }}>
                    <rect x="30" y="6" width="60" height="78" rx="4" fill="#FFFFFF" stroke="#E9CFD3" />
                    <rect x="38" y="16" width="30" height="4" rx="2" fill="#C79AA2" />
                    <rect x="38" y="28" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="36" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="44" width="36" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="56" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="64" width="28" height="3" rx="1.5" fill="#EBD9D6" />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "0 4px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                    Carta de aceptación
                  </span>
                  <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", borderRadius: "999px", padding: "5px 10px", background: "#4A111D", color: "#FBF6F4" }}>
                    ✓ Aprobado
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", padding: "0 4px", marginTop: "auto" }}>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    Ver
                  </a>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
                    </svg>
                    Cambiar
                  </a>
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 12px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ height: "124px", borderRadius: "14px", background: "#FBF6F4", border: "1px solid #EBD9D6", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 120 90" aria-hidden="true" style={{ width: "96px", height: "72px" }}>
                    <rect x="18" y="14" width="84" height="62" rx="6" fill="#FFFFFF" stroke="#E9CFD3" />
                    <rect x="26" y="24" width="24" height="30" rx="3" fill="#E9CFD3" />
                    <rect x="58" y="26" width="34" height="4" rx="2" fill="#C79AA2" />
                    <rect x="58" y="36" width="28" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="58" y="44" width="30" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="26" y="62" width="66" height="3" rx="1.5" fill="#EBD9D6" />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "0 4px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                    Pasaporte
                  </span>
                  <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", borderRadius: "999px", padding: "5px 10px", background: "#4A111D", color: "#FBF6F4" }}>
                    ✓ Aprobado
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", padding: "0 4px", marginTop: "auto" }}>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    Ver
                  </a>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
                    </svg>
                    Cambiar
                  </a>
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 12px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ height: "124px", border: "2px dashed #E9CFD3", borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", background: "#FFFFFF" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "26px", height: "26px" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 16V4M7 9l5-5 5 5" />
                    <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
                  </svg>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#99182A" }}>
                    Subir archivo
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "0 4px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                    Pago SEVIS (I-901)
                  </span>
                  <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", borderRadius: "999px", padding: "5px 10px", background: "#FFFFFF", color: "#99182A", border: "1.5px solid #99182A" }}>
                    Falta subir
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", padding: "0 4px", marginTop: "auto" }}>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
                    </svg>
                    Adjuntar
                  </a>
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 12px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ height: "124px", borderRadius: "14px", background: "#FBF6F4", border: "1px solid #EBD9D6", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 120 90" aria-hidden="true" style={{ width: "96px", height: "72px" }}>
                    <rect x="30" y="6" width="60" height="78" rx="4" fill="#FFFFFF" stroke="#E9CFD3" />
                    <rect x="38" y="16" width="30" height="4" rx="2" fill="#C79AA2" />
                    <rect x="38" y="28" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="36" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="44" width="36" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="56" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="64" width="28" height="3" rx="1.5" fill="#EBD9D6" />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "0 4px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                    Confirmación DS-160
                  </span>
                  <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", borderRadius: "999px", padding: "5px 10px", background: "#F8CCD7", color: "#4A111D" }}>
                    En revisión
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", padding: "0 4px", marginTop: "auto" }}>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    Ver
                  </a>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
                    </svg>
                    Cambiar
                  </a>
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 12px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ height: "124px", border: "2px dashed #E9CFD3", borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", background: "#FFFFFF" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "26px", height: "26px" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 16V4M7 9l5-5 5 5" />
                    <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
                  </svg>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#99182A" }}>
                    Subir archivo
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "0 4px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                    Cita en la embajada
                  </span>
                  <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", borderRadius: "999px", padding: "5px 10px", background: "#FFFFFF", color: "#99182A", border: "1.5px solid #99182A" }}>
                    Falta subir
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", padding: "0 4px", marginTop: "auto" }}>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
                    </svg>
                    Adjuntar
                  </a>
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 12px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ height: "124px", borderRadius: "14px", background: "#FBF6F4", border: "2px solid #99182A", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 120 90" aria-hidden="true" style={{ width: "96px", height: "72px" }}>
                    <rect x="30" y="6" width="60" height="78" rx="4" fill="#FFFFFF" stroke="#E9CFD3" />
                    <rect x="38" y="16" width="30" height="4" rx="2" fill="#C79AA2" />
                    <rect x="38" y="28" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="36" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="44" width="36" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="56" width="44" height="3" rx="1.5" fill="#EBD9D6" />
                    <rect x="38" y="64" width="28" height="3" rx="1.5" fill="#EBD9D6" />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "0 4px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                    Estado de cuenta bancario
                  </span>
                  <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", borderRadius: "999px", padding: "5px 10px", background: "#99182A", color: "#FBF6F4" }}>
                    Corregir
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#99182A", lineHeight: "1.4" }}>
                    Falta el mes de octubre
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", padding: "0 4px", marginTop: "auto" }}>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    Ver
                  </a>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
                    </svg>
                    Adjuntar de nuevo
                  </a>
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 12px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ height: "124px", borderRadius: "14px", background: "#FBF6F4", border: "1px solid #EBD9D6", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 120 90" aria-hidden="true" style={{ width: "96px", height: "72px" }}>
                    <rect x="35" y="8" width="50" height="74" rx="4" fill="#FFFFFF" stroke="#E9CFD3" />
                    <circle cx="60" cy="38" r="12" fill="#C79AA2" />
                    <path d="M40 78c2-14 11-20 20-20s18 6 20 20z" fill="#C79AA2" />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "0 4px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                    Foto 5 x 5 cm
                  </span>
                  <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", borderRadius: "999px", padding: "5px 10px", background: "#4A111D", color: "#FBF6F4" }}>
                    ✓ Aprobado
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", padding: "0 4px", marginTop: "auto" }}>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    Ver
                  </a>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", border: "1.5px solid #EBD9D6", color: "#2A1418" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
                    </svg>
                    Cambiar
                  </a>
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 12px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ height: "124px", border: "2px dashed #E9CFD3", borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", background: "#FFFFFF" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "26px", height: "26px" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 16V4M7 9l5-5 5 5" />
                    <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
                  </svg>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#99182A" }}>
                    Subir archivo
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "0 4px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                    Affidavit of Support
                  </span>
                  <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", borderRadius: "999px", padding: "5px 10px", background: "#FFFFFF", color: "#99182A", border: "1.5px solid #99182A" }}>
                    Falta subir
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", padding: "0 4px", marginTop: "auto" }}>
                  <a href={"#"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
                    </svg>
                    Adjuntar
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div style={{ border: "1px solid #EBD9D6", borderRadius: "24px", overflow: "hidden", background: "#FDFAF9" }}>
            <div style={{ padding: "22px 24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", background: "#FFFFFF" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <h2 style={{ margin: "0", fontSize: "24px", fontWeight: "500" }}>
                  {"Tus "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                    datos
                  </em>
                  {" para el DS-160"}
                </h2>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                  5 de 13 secciones · se guarda solo
                </span>
              </div>
              <div style={{ flex: "0 1 220px", minWidth: "160px" }}>
                <span style={{ height: "6px", borderRadius: "6px", background: "#F6E6E3", display: "block" }}>
                  <span style={{ display: "block", width: "38%", height: "6px", borderRadius: "6px", background: "#4A111D" }}></span>
                </span>
              </div>
            </div>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#2A1418" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span style={{ flex: "1" }}>
                  1. Información personal
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                  Completa · Editar
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Apellidos
                    </span>
                    <input type="text" placeholder="Como en el pasaporte" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombres
                    </span>
                    <input type="text" placeholder="Como en el pasaporte" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre completo en tu alfabeto nativo
                    </span>
                    <input type="text" placeholder="Solo si tu idioma usa otro alfabeto" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Has usado otros nombres? (de soltera, apodos legales)
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Sexo
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Femenino
                      </option>
                      <option>
                        Masculino
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de nacimiento
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ciudad de nacimiento
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Estado o provincia de nacimiento
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      País de nacimiento
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nacionalidad
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tienes otra nacionalidad?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Eres residente permanente de otro país?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Número de identificación nacional
                    </span>
                    <input type="text" placeholder="Cédula, DNI, CURP…" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Número de seguro social de EE. UU.
                    </span>
                    <input type="text" placeholder="Si no tienes, déjalo vacío" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Número de contribuyente de EE. UU. (ITIN)
                    </span>
                    <input type="text" placeholder="Si no tienes, déjalo vacío" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#2A1418" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span style={{ flex: "1" }}>
                  2. Tus estudios en EE. UU.
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                  Completa · Editar
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Por qué quieres estudiar inglés?
                    </span>
                    <textarea rows={3} placeholder="Cuéntalo con tus palabras: tu razón ligada a tus estudios, trabajo o negocio" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", resize: "vertical" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Escuela
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Programa
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ciudad y estado de la escuela
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Número SEVIS (aparece en tu I-20)
                    </span>
                    <input type="text" placeholder="N00…" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de inicio del programa
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de término del programa
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Horario de clases
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Mañana
                      </option>
                      <option>
                        Tarde
                      </option>
                      <option>
                        Noche
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Te han negado una visa de EE. UU. antes?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#2A1418" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span style={{ flex: "1" }}>
                  3. Estado civil
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                  Completa · Editar
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Estado civil
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Soltero(a)
                      </option>
                      <option>
                        Casado(a)
                      </option>
                      <option>
                        Unión libre
                      </option>
                      <option>
                        Divorciado(a)
                      </option>
                      <option>
                        Viudo(a)
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre completo del cónyuge
                    </span>
                    <input type="text" placeholder="Si aplica" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de nacimiento del cónyuge
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nacionalidad del cónyuge
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ciudad y país de nacimiento del cónyuge
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección del cónyuge
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        La misma que la mía
                      </option>
                      <option>
                        Otra
                      </option>
                    </select>
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#2A1418" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span style={{ flex: "1" }}>
                  4. Pasaporte
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                  Completa · Editar
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Tipo de pasaporte
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Ordinario
                      </option>
                      <option>
                        Oficial
                      </option>
                      <option>
                        Diplomático
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Número de pasaporte
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      País que emitió el pasaporte
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ciudad de emisión
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de emisión
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de vencimiento
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Has perdido o te han robado un pasaporte?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#2A1418" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span style={{ flex: "1" }}>
                  5. Dirección y contacto
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                  Completa · Editar
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección
                    </span>
                    <input type="text" placeholder="Calle y número" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ciudad
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Estado o provincia
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Código postal
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      País
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tu dirección postal es diferente?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Teléfono principal
                    </span>
                    <input type="text" placeholder={"+57"} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Teléfono secundario
                    </span>
                    <input type="text" placeholder="Opcional" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Teléfono del trabajo
                    </span>
                    <input type="text" placeholder="Opcional" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Usaste otros números en los últimos 5 años?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Correo electrónico
                    </span>
                    <input type="text" placeholder="correo@ejemplo.com" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Usaste otros correos en los últimos 5 años?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details open style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "600", color: "#2A1418" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#F8CCD7", border: "2px solid #4A111D", boxSizing: "border-box", flex: "none" }}></span>
                <span style={{ flex: "1" }}>
                  6. Patrocinador
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                  Seguir aquí
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Quién paga tus estudios?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Yo mismo
                      </option>
                      <option>
                        Un familiar
                      </option>
                      <option>
                        Otra persona
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre completo del patrocinador
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Parentesco
                    </span>
                    <input type="text" placeholder="Padre, madre, tío…" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Teléfono
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Correo electrónico
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección completa
                    </span>
                    <input type="text" placeholder="Calle, ciudad y país" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                </div>
                <a href={"#"} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                  + Agregar otro patrocinador (hasta 3)
                </a>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#5A4448" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "2px solid #E9CFD3", boxSizing: "border-box", flex: "none" }}></span>
                <span style={{ flex: "1" }}>
                  7. Hijos
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                  Pendiente · Abrir
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tienes hijos?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre completo del hijo o hija
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de nacimiento
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Viaja contigo?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <a href={"#"} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                  + Agregar otro hijo
                </a>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#5A4448" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "2px solid #E9CFD3", boxSizing: "border-box", flex: "none" }}></span>
                <span style={{ flex: "1" }}>
                  8. Padres
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                  Pendiente · Abrir
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Apellidos del padre
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombres del padre
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de nacimiento del padre
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tu padre está en EE. UU.?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Apellidos de la madre
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombres de la madre
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de nacimiento de la madre
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tu madre está en EE. UU.?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#5A4448" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "2px solid #E9CFD3", boxSizing: "border-box", flex: "none" }}></span>
                <span style={{ flex: "1" }}>
                  9. Trabajo
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                  Pendiente · Abrir
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ocupación actual
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Empleado
                      </option>
                      <option>
                        Independiente
                      </option>
                      <option>
                        Estudiante
                      </option>
                      <option>
                        Dueño de negocio
                      </option>
                      <option>
                        Sin empleo
                      </option>
                      <option>
                        Otra
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre del empleador o negocio
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección del trabajo
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Teléfono del trabajo
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de inicio
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ingreso mensual (en moneda local)
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Describe brevemente tus funciones
                    </span>
                    <textarea rows={3} placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", resize: "vertical" }} />
                  </label>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tuviste trabajos anteriores en los últimos 5 años?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <a href={"#"} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                  + Agregar trabajo anterior
                </a>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#5A4448" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "2px solid #E9CFD3", boxSizing: "border-box", flex: "none" }}></span>
                <span style={{ flex: "1" }}>
                  10. Secundaria
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                  Pendiente · Abrir
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre del colegio
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección del colegio
                    </span>
                    <input type="text" placeholder="Ciudad y país" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Año de inicio
                    </span>
                    <input type="text" placeholder="AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Año de término
                    </span>
                    <input type="text" placeholder="AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#5A4448" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "2px solid #E9CFD3", boxSizing: "border-box", flex: "none" }}></span>
                <span style={{ flex: "1" }}>
                  11. Universidad
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                  Pendiente · Abrir
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Estudiaste en la universidad o en un instituto?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre de la institución
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Carrera o programa
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección
                    </span>
                    <input type="text" placeholder="Ciudad y país" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Año de inicio
                    </span>
                    <input type="text" placeholder="AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Año de término
                    </span>
                    <input type="text" placeholder="AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#5A4448" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "2px solid #E9CFD3", boxSizing: "border-box", flex: "none" }}></span>
                <span style={{ flex: "1" }}>
                  12. Viajes y redes sociales
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                  Pendiente · Abrir
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dónde te vas a quedar en EE. UU.
                    </span>
                    <input type="text" placeholder="Dirección, residencia de estudiantes o Airbnb" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de llegada prevista
                    </span>
                    <input type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Has estado antes en EE. UU.?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Has tenido una visa de EE. UU.?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tienes familiares directos en EE. UU.?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Países que visitaste en los últimos 5 años
                    </span>
                    <input type="text" placeholder="Separados por coma" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Idiomas que hablas
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Redes sociales que usaste en los últimos 5 años
                    </span>
                    <textarea rows={3} placeholder="Plataforma y usuario (Instagram, Facebook, TikTok…)" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", resize: "vertical" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Hiciste servicio militar?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Perteneces a alguna organización o grupo?
                    </span>
                    <select style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                  {"Si respondes \"Sí\", te pediremos fechas y detalles."}
                </span>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#5A4448" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "2px solid #E9CFD3", boxSizing: "border-box", flex: "none" }}></span>
                <span style={{ flex: "1" }}>
                  13. Contactos de emergencia
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                  Pendiente · Abrir
                </span>
              </summary>
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 1: nombre completo
                    </span>
                    <input type="text" placeholder="No puede ser familiar" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 1: teléfono
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 1: correo
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 1: dirección
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 2: nombre completo
                    </span>
                    <input type="text" placeholder="No puede ser familiar" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 2: teléfono
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 2: correo
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 2: dirección
                    </span>
                    <input type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
          </div>
          <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#99182A", flex: "none" }}></span>
            Todo lo que escribes y subes se guarda solo y llega al instante al equipo Udreamms.
          </p>
          {" "}
          <a href={"#"} style={{ position: "fixed", right: "28px", bottom: "28px", display: "flex", alignItems: "center", gap: "10px", background: "#4A111D", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "15px", padding: "14px 20px", borderRadius: "999px", boxShadow: "0 8px 24px rgba(74,17,29,0.25)" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
            Escribir al equipo
          </a>
          {" "}
        </main>
      </div>
    </div>
  );
}
