"use client";

import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { medio } from "@/config/medios";
import { rutaVisible } from "@/config/interruptores";
import "./ProgramaVida.css";

export default function ProgramaVida() {
  return (
    <div className="dc-ProgramaVida">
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
            <a href={"/portal/programas/proceso-de-visa"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", background: "#4A111D", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <main style={{ flex: "999 1 640px", minWidth: "0", padding: "36px 48px 64px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px", maxWidth: "1240px" }}>
          <nav aria-label="Ruta" style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448", display: "flex", gap: "8px" }}>
            <a href={"/portal"} style={{ color: "#5A4448" }}>
              Mis programas
            </a>
            <span>
              /
            </span>
            <span style={{ color: "#2A1418", fontWeight: "600" }}>
              Vida en Estados Unidos
            </span>
          </nav>
          <section aria-label="Programa Vida en Estados Unidos, con Uli" style={{ position: "relative", overflow: "hidden", background: "#14080B", color: "#FBF6F4", borderRadius: "28px" }}>
            <div style={{ position: "relative", minHeight: "540px", display: "flex", alignItems: "center" }}>
              {" "}
              <img src={medio("d7de4519c917bac71bfae70296f40512")} alt="Programa Vida en Estados Unidos, con Uli" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "right center" }} />
              {" "}
              <span style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(20,8,11,0.92) 0%, rgba(20,8,11,0.7) 32%, rgba(20,8,11,0) 62%)" }}></span>
              {" "}
              <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "160px", background: "linear-gradient(180deg, rgba(20,8,11,0) 0%, #14080B 100%)" }}></span>
              {" "}
              <div style={{ position: "relative", padding: "56px 56px 72px", maxWidth: "640px", display: "flex", flexDirection: "column", gap: "18px" }}>
                {" "}
                <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "600", letterSpacing: "0.32em", color: "#F8CCD7" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F8CCD7", display: "inline-block" }}></span>
                  PROGRAMA 02
                </span>
                {" "}
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "64px", fontWeight: "600", letterSpacing: "0.04em", lineHeight: "0.95", color: "#FBF6F4", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}>
                    VIDA EN
                    <br />
                    ESTADOS UNIDOS
                  </span>
                </span>
                {" "}
                <span style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                  <span style={{ fontWeight: "700", color: "#F8CCD7" }}>
                    Con Uli
                  </span>
                  <span>
                    ·
                  </span>
                  <span style={{  }}>
                    15 lecciones
                  </span>
                  <span>
                    ·
                  </span>
                  <span style={{  }}>
                    Se abrió con tu visa aprobada
                  </span>
                </span>
                {" "}
                <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55", color: "#E9CFD3" }}>
                  Lo esencial para moverte, ordenar tu dinero y cuidar tu estatus. En español y explicado por quienes ya lo vivieron.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
                  {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-1") && (
                    <a href={"/portal/programas/vida-en-estados-unidos/clase-1"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", background: "#FBF6F4", color: "#14080B", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "700", fontSize: "18px", padding: "14px 30px 14px 24px", borderRadius: "8px" }}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="#14080B">
                        <path d="M6 3.5l15 8.5-15 8.5z" />
                      </svg>
                      Empezar: Bienvenida
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start" }}>
            <section style={{ flex: "999 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
              <h2 style={{ margin: "14px 0 0", fontSize: "26px", fontWeight: "500" }}>
                Lo esencial para moverte
              </h2>
              <p style={{ margin: "0 0 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#5A4448" }}>
                9 lecciones
              </p>
              {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-1") && (
                <a href={"/portal/programas/vida-en-estados-unidos/clase-1"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("25dfa5fe8a5f65d58a9f517f57aaab83")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      4:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Lección 0
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Bienvenida
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Lo esencial para moverte en Estados Unidos
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-2") && (
                <a href={"/portal/programas/vida-en-estados-unidos/clase-2"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("1dc3f600395e6f5418f0d9f41e37a02f")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      10:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Lección 1
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Licencia de conducir
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Requisitos, examen y dónde sacarla
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-3") && (
                <a href={"/portal/programas/vida-en-estados-unidos/clase-3"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("7867308c1882baf163e9fa31878a72e9")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      8:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Lección 2
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Cuenta bancaria
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Qué banco elegir y qué documentos llevar
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-4") && (
                <a href={"/portal/programas/vida-en-estados-unidos/clase-4"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("7e943211b074320f83eb18ae97e258c4")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      12:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Lección 3
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Puntaje de crédito
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Qué es, cómo empezar y cómo cuidarlo
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-5") && (
                <a href={"/portal/programas/vida-en-estados-unidos/clase-5"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("52a161be44d148a09ff8d76236b86da0")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      9:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Lección 4
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Número ITIN
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Qué es, quién lo necesita y cómo pedirlo
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-6") && (
                <a href={"/portal/programas/vida-en-estados-unidos/clase-6"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("560ddf5626bc12c3b185075bd9f6e576")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      11:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Lección 5
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Impuestos
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      El formulario 8843 y cuándo debes declarar
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-7") && (
                <a href={"/portal/programas/vida-en-estados-unidos/clase-7"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("9101c08aad3a9bb682993059c01bee69")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      12:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Lección 6
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Vivienda
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Arriendos, depósitos y contratos
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-8") && (
                <a href={"/portal/programas/vida-en-estados-unidos/clase-8"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("72a7e516ba5f880b13fae54529e8c49f")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      8:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Lección 7
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Transporte
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Auto, tren y bus: qué te conviene
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-9") && (
                <a href={"/portal/programas/vida-en-estados-unidos/clase-9"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("7c8b658f81c0e7ee4a5ed9096f3618c7")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      10:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Lección 8
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Vida diaria
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Apps, tiendas y servicios que sí o sí debes tener
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              <h2 style={{ margin: "14px 0 0", fontSize: "26px", fontWeight: "500" }}>
                Cuida tu estatus
              </h2>
              <p style={{ margin: "0 0 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#5A4448" }}>
                6 lecciones · Información general, no es asesoría legal
              </p>
              {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-1") && (
                <a href={"/portal/programas/vida-en-estados-unidos/extra-1"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("c849ae58af05287775d6c80a184348dc")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      6:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Estatus 1
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Horas de clase y asistencia
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Lo mínimo para mantener tu estatus
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-2") && (
                <a href={"/portal/programas/vida-en-estados-unidos/extra-2"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("f4ab9174e03e7c274ce051504d32f0ae")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      8:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Estatus 2
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Tu I-20 al día
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Fechas, firmas y cómo extenderlo
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-3") && (
                <a href={"/portal/programas/vida-en-estados-unidos/extra-3"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("c23d9d38ae86950a72b0742bbee20744")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      7:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Estatus 3
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Cambiar de escuela
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Cómo transferir tu I-20 sin riesgos
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-4") && (
                <a href={"/portal/programas/vida-en-estados-unidos/extra-4"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("2cc7204052fa212476436961ac600cb0")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      7:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Estatus 4
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Viajar y volver
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Qué revisar antes de salir del país
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-5") && (
                <a href={"/portal/programas/vida-en-estados-unidos/extra-5"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("76ec03ed05e348497baa42d7c4323e77")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      4:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Estatus 5
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Si cambias de dirección
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      A quién avisar y en qué plazo
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
              {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-6") && (
                <a href={"/portal/programas/vida-en-estados-unidos/extra-6"} style={{ display: "flex", alignItems: "center", gap: "18px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                  <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                    <img src={medio("9108163d16f1898178211a18b3541ef0")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                      9:00
                    </span>
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                      Estatus 6
                    </span>
                    <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                      Cuando terminas tu programa
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                      Tus opciones y los plazos que corren
                    </span>
                  </span>
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                </a>
              )}
            </section>
            <aside style={{ flex: "1 1 290px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ background: "#F6E6E3", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                  ¿DUDAS SOBRE TU ESTATUS?
                </span>
                <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.5" }}>
                  Para tu caso puntual, habla con el encargado de estudiantes internacionales de tu escuela o con un abogado de inmigración.
                </p>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
