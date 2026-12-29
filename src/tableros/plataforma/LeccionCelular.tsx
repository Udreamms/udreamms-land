"use client";

import VideoProtegido from "@/ui2027/portal/VideoProtegido";
import { rutaClase, useProgreso } from "@/ui2027/portal/progreso";
import { ENLACES, enlace } from "@/config/enlaces";
import { medio } from "@/config/medios";
import "./LeccionCelular.css";

export default function LeccionCelular() {
  const pr = useProgreso();
  return (
    <div className="dc-LeccionCelular">
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#FBF6F4", color: "#2A1418", fontFamily: "Jost, Helvetica, sans-serif" }}>
        <header style={{ position: "sticky", top: "0", zIndex: "5", background: "#FBF6F4", display: "flex", alignItems: "center", gap: "10px", padding: "14px 16px", borderBottom: "1px solid #EBD9D6" }}>
          <a href={"/portal/programas/proceso-de-visa"} aria-label="Volver a Proceso migratorio" style={{ width: "36px", height: "36px", borderRadius: "50%", border: "1px solid #EBD9D6", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="#4A111D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </a>
          <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "1px" }}>
            <span style={{ fontSize: "15px", fontWeight: "500" }}>
              Proceso migratorio
            </span>
            <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448" }}>
              Lección 2 de 9
            </span>
          </span>
        </header>
        <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "0px", overflow: "hidden", background: "#000" }}>
          <VideoProtegido id="e05c281fd87cf8b2cd954bee93278691" poster={medio("745509989670f0506316c4b851cc0d93")} controls playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#000" }} />
        </div>
        <main style={{ flex: "1", padding: "20px 20px 32px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <aside aria-label="Plan Esencial" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#F6E6E3", border: "1px solid #F8CCD7", borderRadius: "18px", padding: "18px" }}>
            <span style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <span style={{ width: "38px", height: "38px", borderRadius: "50%", background: "#F8CCD7", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "19px", height: "19px" }} fill="none" stroke="#4A111D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="8" r="3.2" />
                  <circle cx="16.5" cy="9" r="2.6" />
                  <path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6M14.5 14.6c.6-.2 1.3-.3 2-.3 2.2 0 3.9 1.3 4.4 3.9" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2", color: "#2A1418" }}>
                  {"¿Prefieres que lo hagamos "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                    contigo
                  </em>
                  ?
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                  Nuestro equipo se encarga de tu escuela, tu I-20 y tus documentos, y practica la entrevista contigo. Los $47 que ya pagaste se descuentan del plan.
                </span>
              </span>
            </span>
            <a href={ENLACES.planEsencial} style={{ display: "block", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "13px 22px", textAlign: "center", whiteSpace: "nowrap" }}>
              Ver plan Esencial →
            </a>
          </aside>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A" }}>
              LECCIÓN 2
            </span>
            <h1 style={{ margin: "0", fontSize: "32px", fontWeight: "500", lineHeight: "1.1" }}>
              {"Elige tu escuela y "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.1em", color: "#99182A" }}>
                aplica
              </em>
            </h1>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <button type="button" aria-pressed={pr.vista(2)} onClick={() => pr.marcar(2)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#4A111D", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "999px", padding: "12px 10px", ...(pr.vista(2) ? { background: "#4A111D", color: "#FBF6F4", borderColor: "#4A111D" } : {}) }}>
              {pr.vista(2) ? "✓ Vista" : "Marcar como vista"}
            </button>
            <a href={"/portal/programas/proceso-de-visa/clase-3"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "12px 10px", textAlign: "center" }}>
              Siguiente →
            </a>
          </div>
          <section style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <h2 style={{ margin: "0", fontSize: "20px", fontWeight: "500" }}>
              En esta lección aprenderás
            </h2>
            <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "16px" }}>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "28px", lineHeight: "1", color: "#99182A" }}>
                01
              </span>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45" }}>
                Cómo es cada escuela: MILA, Lumos, UCEDA y Talk
              </span>
            </div>
            <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "16px" }}>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "28px", lineHeight: "1", color: "#99182A" }}>
                02
              </span>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45" }}>
                Cómo aplicar con el código Udreamms para que te acompañemos en tu solicitud
              </span>
            </div>
            <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "16px" }}>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "28px", lineHeight: "1", color: "#99182A" }}>
                03
              </span>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45" }}>
                Qué pasa después: cuándo y cómo recibes tu I-20
              </span>
            </div>
          </section>
          <section style={{ background: "#4A111D", color: "#FBF6F4", borderRadius: "22px", padding: "22px 18px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                TU SIGUIENTE PASO
              </span>
              <span style={{ fontSize: "26px", fontWeight: "500", lineHeight: "1.1" }}>
                {"Aplica a tu "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                  escuela
                </em>
              </span>
              <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#E9CFD3" }}>
                Elige una escuela y aplica con el código Udreamms para que te acompañemos en tu solicitud.
              </p>
              <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", border: "1px dashed rgba(248,204,215,0.6)", borderRadius: "10px", padding: "7px 10px" }}>
                {"Código Udreamms: "}
                <span style={{ color: "#F8CCD7", letterSpacing: "0.08em" }}>
                  UDREAMMS
                </span>
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div style={{ background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "16px", padding: "14px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "20px", fontWeight: "500" }}>
                    MILA
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Escuela de inglés aliada
                  </span>
                </span>
                <a href={enlace(ENLACES.aplicarMila, "#aplicar-mila")} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", background: "#F8CCD7", borderRadius: "999px", padding: "8px 12px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  {"Aplicar "}
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </div>
              <div style={{ background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "16px", padding: "14px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "20px", fontWeight: "500" }}>
                    Lumos
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Escuela de inglés aliada
                  </span>
                </span>
                <a href={enlace(ENLACES.aplicarLumos, "#aplicar-lumos")} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", background: "#F8CCD7", borderRadius: "999px", padding: "8px 12px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  {"Aplicar "}
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </div>
              <div style={{ background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "16px", padding: "14px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "20px", fontWeight: "500" }}>
                    UCEDA
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Escuela de inglés aliada
                  </span>
                </span>
                <a href={enlace(ENLACES.aplicarUceda, "#aplicar-uceda")} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", background: "#F8CCD7", borderRadius: "999px", padding: "8px 12px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  {"Aplicar "}
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </div>
              <div style={{ background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "16px", padding: "14px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "20px", fontWeight: "500" }}>
                    Talk
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Escuela de inglés aliada
                  </span>
                </span>
                <a href={enlace(ENLACES.aplicarTalk, "#aplicar-talk")} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", background: "#F8CCD7", borderRadius: "999px", padding: "8px 12px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  {"Aplicar "}
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid rgba(251,246,244,0.16)", paddingTop: "16px" }}>
              <span style={{ fontSize: "16px", fontWeight: "500" }}>
                ¿Buscas otra escuela? Revisa que esté acreditada
              </span>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                Buscador oficial del gobierno de EE. UU. con todas las escuelas certificadas para la visa F-1
              </span>
              <a href={"https://studyinthestates.dhs.gov/school-search"} target="_blank" rel="noopener" style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", border: "1px solid rgba(251,246,244,0.5)", borderRadius: "999px", padding: "10px 16px", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                {"Buscar escuela "}
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            </div>
          </section>
          <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", overflow: "hidden" }}>
            <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px", cursor: "pointer" }}>
              <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontSize: "17px", fontWeight: "500" }}>
                  Las 9 lecciones del programa
                </span>
                <span style={{ height: "5px", borderRadius: "5px", background: "#F6E6E3", display: "block" }}>
                  <span style={{ display: "block", width: "22%", height: "5px", borderRadius: "5px", background: "#4A111D" }}></span>
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448" }}>
                  2 de 9 lecciones
                </span>
              </span>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #EBD9D6", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px" }}>
              <span style={{ width: "20px", flex: "none", color: "#4A111D" }}>
                ✓
              </span>
              <span style={{ flex: "1" }}>
                1 Bienvenida
              </span>
              <span style={{ color: "#5A4448" }}>
                1:40
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #EBD9D6", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", background: "#F6E6E3", fontWeight: "600" }}>
              <span style={{ width: "20px", flex: "none", color: "#4A111D" }}>
                ▶
              </span>
              <span style={{ flex: "1" }}>
                2 Elige tu escuela y aplica
              </span>
              <span style={{ color: "#5A4448" }}>
                3:50
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #EBD9D6", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px" }}>
              <span style={{ width: "20px", flex: "none", color: "#4A111D" }}>
                ○
              </span>
              <span style={{ flex: "1" }}>
                3 Tarifa SEVIS
              </span>
              <span style={{ color: "#5A4448" }}>
                3:16
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #EBD9D6", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px" }}>
              <span style={{ width: "20px", flex: "none", color: "#4A111D" }}>
                ○
              </span>
              <span style={{ flex: "1" }}>
                4 DS-160
              </span>
              <span style={{ color: "#5A4448" }}>
                3:12
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #EBD9D6", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px" }}>
              <span style={{ width: "20px", flex: "none", color: "#4A111D" }}>
                ○
              </span>
              <span style={{ flex: "1" }}>
                5 Paga y agenda tu cita
              </span>
              <span style={{ color: "#5A4448" }}>
                3:00
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #EBD9D6", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px" }}>
              <span style={{ width: "20px", flex: "none", color: "#4A111D" }}>
                ○
              </span>
              <span style={{ flex: "1" }}>
                6 Tu entrevista
              </span>
              <span style={{ color: "#5A4448" }}>
                3:12
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #EBD9D6", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px" }}>
              <span style={{ width: "20px", flex: "none", color: "#4A111D" }}>
                ○
              </span>
              <span style={{ flex: "1" }}>
                7 Las preguntas del cónsul
              </span>
              <span style={{ color: "#5A4448" }}>
                3:05
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #EBD9D6", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px" }}>
              <span style={{ width: "20px", flex: "none", color: "#4A111D" }}>
                ○
              </span>
              <span style={{ flex: "1" }}>
                8 Si te niegan la visa
              </span>
              <span style={{ color: "#5A4448" }}>
                2:38
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "12px 16px", borderTop: "1px solid #EBD9D6", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px" }}>
              <span style={{ width: "20px", flex: "none", color: "#4A111D" }}>
                ○
              </span>
              <span style={{ flex: "1" }}>
                9 Prepara tu viaje
              </span>
              <span style={{ color: "#5A4448" }}>
                2:49
              </span>
            </div>
          </details>
        </main>
      </div>
    </div>
  );
}
