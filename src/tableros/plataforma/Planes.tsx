"use client";

import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { rutaVisible } from "@/config/interruptores";
import "./Planes.css";

export default function Planes() {
  return (
    <div className="dc-Planes">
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
            <a href={"/portal/mi-proceso"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
              <a href={"/portal/siguiente-nivel"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", background: "#4A111D", color: "#FBF6F4" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <main style={{ flex: "999 1 640px", minWidth: "0", background: "#14080B", color: "#FBF6F4", padding: "48px 48px 72px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "44px" }}>
          {" "}
          {rutaVisible("/portal/siguiente-nivel") && (
            <a href={"/portal/siguiente-nivel"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "500", color: "#C79AA2" }}>
              ← Siguiente nivel
            </a>
          )}
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "640px" }}>
              {" "}
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                MEJORA TU PLAN
              </span>
              {" "}
              <h1 style={{ margin: "0", fontSize: "46px", fontWeight: "500", lineHeight: "1.05" }}>
                {"Elige qué tan lejos quieres "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                  llegar
                </em>
                .
              </h1>
              <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "17px", lineHeight: "1.55", color: "#E9CFD3" }}>
                Empieza gratis, desbloquea todas las masterclasses o trabaja 1 a 1 con un mentor cada semana.
              </p>
            </div>
            {" "}
            <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3", background: "rgba(251,246,244,0.06)", border: "1px solid rgba(251,246,244,0.14)", borderRadius: "999px", padding: "10px 16px" }}>
              {"Tu plan actual: "}
              <strong style={{ color: "#FBF6F4" }}>
                Gratis
              </strong>
            </span>
            {" "}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "stretch" }}>
            <div style={{ position: "relative", flex: "1 1 260px", minWidth: "0", background: "rgba(251,246,244,0.05)", color: "#FBF6F4", border: "1px solid rgba(251,246,244,0.14)", borderRadius: "24px", padding: "30px 26px", display: "flex", flexDirection: "column", gap: "18px" }}>
              {" "}
              <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                PARA EMPEZAR
              </span>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontSize: "24px", fontWeight: "500" }}>
                  Gratis
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#C79AA2" }}>
                  Prueba el método antes de comprometerte.
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                <span style={{ fontSize: "44px", fontWeight: "500", lineHeight: "1" }}>
                  $0
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#C79AA2" }}></span>
              </div>
              <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>
                    La primera masterclass de cada área
                  </span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>
                    Las herramientas que recomendamos, con sus enlaces
                  </span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>
                    Comunidad Udreamms
                  </span>
                </li>
              </ul>
              <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "10px", paddingTop: "8px" }}>
                <a href={"#"} style={{ textAlign: "center", border: "1.5px solid rgba(251,246,244,0.4)", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "14px 20px", borderRadius: "999px" }}>
                  Es tu plan actual
                </a>
              </div>
            </div>
            <div style={{ position: "relative", flex: "1 1 260px", minWidth: "0", background: "#FBF6F4", color: "#2A1418", border: "2px solid #F8CCD7", borderRadius: "24px", padding: "30px 26px", display: "flex", flexDirection: "column", gap: "18px" }}>
              <span style={{ position: "absolute", top: "-13px", left: "24px", background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", padding: "5px 12px", borderRadius: "999px" }}>
                EL MÁS ELEGIDO
              </span>
              {" "}
              <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A" }}>
                ACCESO COMPLETO
              </span>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontSize: "24px", fontWeight: "500" }}>
                  Siguiente nivel
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                  Todo lo que nadie te explicó cuando llegaste, con una ruta clara para terminarlo.
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                <span style={{ fontSize: "44px", fontWeight: "500", lineHeight: "1" }}>
                  $97
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                  pago único · 3 meses
                </span>
              </div>
              <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#99182A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>
                    {"Las 37 masterclasses, incluida la serie \"La ruta para crear un negocio de $0 a $1K en Estados Unidos\""}
                  </span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#99182A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>
                    Ruta de 12 semanas: qué ver cada semana
                  </span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#99182A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>
                    Material descargable: plantillas, listas y calculadoras
                  </span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#99182A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>
                    Masterclasses nuevas mientras tengas acceso
                  </span>
                </li>
              </ul>
              <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "10px", paddingTop: "8px" }}>
                <a href={"#"} style={{ textAlign: "center", background: "#4A111D", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "15px 20px", borderRadius: "999px" }}>
                  Desbloquear por $97
                </a>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448", textAlign: "center" }}>
                  ¿Se te acaba el acceso? Renueva 3 meses más por $47.
                </span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                MENTORÍA 1 A 1
              </span>
              {" "}
              <h2 style={{ margin: "0", fontSize: "34px", fontWeight: "500", lineHeight: "1.1" }}>
                {"¿Quieres ir más rápido? Hazlo "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                  acompañado
                </em>
                .
              </h2>
              <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55", color: "#E9CFD3", maxWidth: "680px" }}>
                Una llamada 1 a 1 cada semana, un plan hecho para ti y alguien que te pide cuentas. Incluye el acceso completo a Siguiente nivel.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "stretch" }}>
              <div style={{ flex: "1 1 340px", minWidth: "0", background: "linear-gradient(160deg, #4A111D 0%, #2A1418 100%)", border: "1px solid rgba(248,204,215,0.25)", borderRadius: "24px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "18px" }}>
                {" "}
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                  MENTORÍA DE NEGOCIOS
                </span>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "26px", fontWeight: "500", lineHeight: "1.15" }}>
                    Haz crecer tu negocio
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#F8CCD7" }}>
                    Con el equipo fundador de Udreamms
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.5", color: "#E9CFD3" }}>
                    Marketing, ventas y crecimiento: cómo conseguir clientes, vender más y hacer crecer tu negocio en Estados Unidos.
                  </span>
                </div>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>
                      4 llamadas 1 a 1 al mes (una por semana)
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>
                      Plan de crecimiento para tu negocio
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>
                      Revisión de tu marketing, tus redes y tus ventas
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>
                      Acceso completo a Siguiente nivel incluido
                    </span>
                  </li>
                </ul>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px", paddingTop: "18px", borderTop: "1px solid rgba(251,246,244,0.14)", marginTop: "auto" }}>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "30px", fontWeight: "500" }}>
                      $397
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#C79AA2" }}>
                        {" al mes"}
                      </span>
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                      Cupos limitados cada mes
                    </span>
                  </span>
                  {" "}
                  <a href={"#"} style={{ background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "15px", padding: "14px 22px", borderRadius: "999px" }}>
                    Postular a la mentoría
                  </a>
                  {" "}
                </div>
              </div>
              <div style={{ flex: "1 1 340px", minWidth: "0", background: "linear-gradient(160deg, #4A111D 0%, #2A1418 100%)", border: "1px solid rgba(248,204,215,0.25)", borderRadius: "24px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "18px" }}>
                {" "}
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                  MENTORÍA FINANCIERA
                </span>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "26px", fontWeight: "500", lineHeight: "1.15" }}>
                    Ordena y haz crecer tu dinero
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#F8CCD7" }}>
                    Con un experto en finanzas personales
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.5", color: "#E9CFD3" }}>
                    Bancos, crédito, ahorro e inversión: un plan para tu dinero según tu situación real.
                  </span>
                </div>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>
                      4 llamadas 1 a 1 al mes (una por semana)
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>
                      Plan personal para tu crédito y tus ahorros
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>
                      Tu primera estrategia de inversión, paso a paso
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", flex: "none", marginTop: "3px" }} fill="none" stroke="#F8CCD7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>
                      Acceso completo a Siguiente nivel incluido
                    </span>
                  </li>
                </ul>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px", paddingTop: "18px", borderTop: "1px solid rgba(251,246,244,0.14)", marginTop: "auto" }}>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "30px", fontWeight: "500" }}>
                      $397
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#C79AA2" }}>
                        {" al mes"}
                      </span>
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                      Cupos limitados cada mes
                    </span>
                  </span>
                  {" "}
                  <a href={"#"} style={{ background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "15px", padding: "14px 22px", borderRadius: "999px" }}>
                    Postular a la mentoría
                  </a>
                  {" "}
                </div>
              </div>
            </div>
          </div>
          <p style={{ margin: "0", paddingTop: "20px", borderTop: "1px solid rgba(251,246,244,0.12)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", lineHeight: "1.5", color: "#C79AA2", maxWidth: "760px" }}>
            Contenido educativo y de acompañamiento, no es asesoría financiera, legal ni de inversiones. Los negocios y la mentoría de negocios son para quienes tienen un estatus migratorio que les permite emprender.
          </p>
        </main>
      </div>
    </div>
  );
}
