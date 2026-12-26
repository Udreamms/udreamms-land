"use client";

import { ENLACES } from "@/config/enlaces";
import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { rutaVisible } from "@/config/interruptores";
import "./Contactanos.css";

export default function Contactanos() {
  return (
    <div className="dc-Contactanos">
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
              <a href={"/portal/siguiente-nivel"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
                </svg>
                Siguiente nivel
              </a>
            )}
            {" "}
            <a href={"/portal/recomienda"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
                <path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1zM12 7c1.5-3 5-3 5-1s-3 1-5 1z" />
              </svg>
              Recomienda y gana
            </a>
            {" "}
            <a href={"/portal/contacto"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", background: "#4A111D", color: "#FBF6F4" }}>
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
        <main style={{ flex: "999 1 640px", minWidth: "0", padding: "40px 48px 64px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "36px", maxWidth: "1240px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "720px" }}>
            <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A" }}>
              ESTAMOS PARA AYUDARTE
            </span>
            <h1 style={{ margin: "0", fontSize: "44px", fontWeight: "500", lineHeight: "1.05" }}>
              Contáctanos
            </h1>
            <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "17px", lineHeight: "1.55", color: "#5A4448" }}>
              Escríbenos por WhatsApp o agenda una videollamada con nuestro equipo. Te respondemos todos los días, en tu horario.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "22px", alignItems: "stretch" }}>
            <div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "16px", background: "#FFFFFF", color: "#2A1418", border: "1px solid #EBD9D6", borderRadius: "26px", padding: "30px" }}>
              {" "}
              <span style={{ width: "56px", height: "56px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "26px", height: "26px" }} fill="#4A111D">
                  <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z" />
                </svg>
              </span>
              {" "}
              <span style={{ fontSize: "26px", fontWeight: "500", lineHeight: "1.15" }}>
                Escríbenos por WhatsApp
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                Para dudas rápidas sobre tu proceso, tus clases o tu cuenta.
              </p>
              {" "}
              <span style={{ fontSize: "20px", fontWeight: "500", letterSpacing: "0.02em" }}>
                +1 385 416 2224
              </span>
              {" "}
              <a href={"https://wa.me/13854162224"} target="_blank" rel="noopener" style={{ marginTop: "auto", alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "14px 24px" }}>
                Abrir WhatsApp
              </a>
              {" "}
            </div>
            <div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "16px", background: "#4A111D", color: "#FBF6F4", border: "1px solid #4A111D", borderRadius: "26px", padding: "30px" }}>
              {" "}
              <span style={{ width: "56px", height: "56px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "26px", height: "26px" }} fill="none" stroke="#4A111D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                  <path d="M15.5 10.5l6-3.5v10l-6-3.5z" />
                </svg>
              </span>
              {" "}
              <span style={{ fontSize: "26px", fontWeight: "500", lineHeight: "1.15" }}>
                Agenda una videollamada
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55", color: "#E9CFD3" }}>
                Habla con nuestro equipo cara a cara, por videollamada y en español. Elige el día y la hora que te acomoden.
              </p>
              {" "}
              <a href={ENLACES.agendarVideollamada} target="_blank" rel="noopener" style={{ marginTop: "auto", alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", fontWeight: "600", color: "#4A111D", background: "#F8CCD7", borderRadius: "999px", padding: "14px 24px" }}>
                Agendar videollamada
              </a>
              {" "}
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <div style={{ flex: "1 1 300px", display: "flex", alignItems: "center", gap: "14px", background: "#F6E6E3", borderRadius: "20px", padding: "20px 24px" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>
                  ¿Prefieres escribir un correo?
                </span>
                <a href={"mailto:services@udreamms.com"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderBottom: "2px solid #99182A", alignSelf: "flex-start" }}>
                  services@udreamms.com
                </a>
              </span>
            </div>
            <div style={{ flex: "1 1 300px", display: "flex", alignItems: "center", gap: "14px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "20px 24px" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>
                  ¿Tienes una duda común?
                </span>
                <a href={"/portal/preguntas-frecuentes"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                  Busca en preguntas frecuentes
                </a>
              </span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
