"use client";

import VideoProtegido from "@/ui2027/portal/VideoProtegido";
import { rutaClase, useProgreso } from "@/ui2027/portal/progreso";
import { Inicial } from "@/ui2027/portal/Sesion";
import { medio } from "@/config/medios";
import "./Leccion4.css";

export default function Leccion4() {
  const pr = useProgreso();
  return (
    <div className="dc-Leccion4">
      <div style={{ minHeight: "100vh", background: "#FBF6F4", fontFamily: "Jost, Helvetica, sans-serif", color: "#2A1418" }}>
        <header style={{ borderBottom: "1px solid #EBD9D6" }}>
          <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "14px 40px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
            {" "}
            <a href={"/portal/programas/proceso-de-visa"} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "500" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
              Proceso migratorio
            </a>
            {" "}
            <span style={{ color: "#C79AA2" }}>
              /
            </span>
            {" "}
            <span style={{ fontSize: "15px", color: "#5A4448" }}>
              Lección 5 · Paga y agenda tu cita
            </span>
            {" "}
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "12px" }}>
              <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "30px", height: "30px", flex: "none" }}>
                <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#4A111D" strokeWidth="20" strokeLinecap="round" />
                <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
              </svg>
              <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#4A111D", border: "2px solid #F8CCD7", color: "#FBF6F4", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "14px", boxSizing: "border-box" }}>
                <Inicial />
              </span>
            </div>
          </div>
        </header>
        <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "32px 40px 72px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
          <main style={{ flex: "999 1 640px", minWidth: "0", display: "flex", flexDirection: "column", gap: "26px" }}>
            <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "24px", overflow: "hidden", background: "#000" }}>
              <VideoProtegido id="29e0905600c595260e5d9b347a978b79" poster={medio("e2ac3e12185fd90b5b9cc6e619904da2")} controls playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#000" }} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "640px" }}>
                {" "}
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                  LECCIÓN 5
                </span>
                {" "}
                <h1 style={{ margin: "0", fontSize: "40px", fontWeight: "500", lineHeight: "1.1" }}>
                  {"Paga y agenda tu "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.1em", color: "#99182A" }}>
                    cita
                  </em>
                </h1>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button type="button" aria-pressed={pr.vista(5)} onClick={() => pr.marcar(5)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", color: "#4A111D", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "999px", padding: "13px 22px", cursor: "pointer", ...(pr.vista(5) ? { background: "#4A111D", color: "#FBF6F4", borderColor: "#4A111D" } : {}) }}>
                  {pr.vista(5) ? "✓ Vista" : "Marcar como vista"}
                </button>
                {" "}
                <a href={"/portal/programas/proceso-de-visa/clase-6"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "13px 22px" }}>
                  Siguiente lección →
                </a>
                {" "}
              </div>
            </div>
            <section aria-label="En esta lección aprenderás" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ fontSize: "20px", fontWeight: "500" }}>
                En esta lección aprenderás
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <div style={{ flex: "1 1 200px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", lineHeight: "1", color: "#99182A" }}>
                    01
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                    Cómo pagar la tarifa de la visa
                  </span>
                </div>
                <div style={{ flex: "1 1 200px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", lineHeight: "1", color: "#99182A" }}>
                    02
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                    Cómo agendar tu cita en la embajada de tu país
                  </span>
                </div>
                <div style={{ flex: "1 1 200px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", lineHeight: "1", color: "#99182A" }}>
                    03
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                    Qué hacer si no hay fechas disponibles
                  </span>
                </div>
              </div>
            </section>
            <section aria-label="Tu siguiente paso" style={{ background: "#4A111D", color: "#FBF6F4", borderRadius: "26px", padding: "32px", display: "flex", flexDirection: "column", gap: "22px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "600px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.18em", color: "#F8CCD7" }}>
                  TU SIGUIENTE PASO
                </span>
                <span style={{ fontSize: "32px", fontWeight: "500", lineHeight: "1.1" }}>
                  {"Agenda tu "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                    cita
                  </em>
                </span>
                <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.55", color: "#E9CFD3" }}>
                  Paga la tarifa y elige tu fecha. Cuando tengas la confirmación, imprímela.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <div style={{ flex: "1 1 220px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "18px", padding: "22px", display: "flex", flexDirection: "column", gap: "16px", justifyContent: "space-between" }}>
                  <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontSize: "20px", fontWeight: "500" }}>
                      Agenda tu cita
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.45", color: "#E9CFD3" }}>
                      Página oficial para solicitar tu cita de visa de EE. UU.
                    </span>
                  </span>
                  <a href={"https://ais.usvisa-info.com"} target="_blank" rel="noopener" style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#4A111D", background: "#F8CCD7", borderRadius: "999px", padding: "10px 16px", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    {"Agendar cita "}
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </a>
                </div>
                <div style={{ flex: "1 1 220px", border: "1px dashed rgba(248,204,215,0.45)", borderRadius: "18px", padding: "22px", display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(248,204,215,0.15)", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z" />
                    </svg>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontSize: "20px", fontWeight: "500" }}>
                      Guarda tu confirmación
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.45", color: "#E9CFD3" }}>
                      Imprime la confirmación de tu cita y el recibo de pago, y guárdalos en tu carpeta
                    </span>
                  </span>
                </div>
              </div>
            </section>
          </main>
          <aside style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", overflow: "hidden" }}>
              <div style={{ padding: "20px 22px", display: "flex", flexDirection: "column", gap: "10px", borderBottom: "1px solid #EBD9D6" }}>
                {" "}
                <span style={{ fontSize: "18px", fontWeight: "500" }}>
                  Proceso migratorio
                </span>
                {" "}
                <span style={{ height: "5px", borderRadius: "5px", background: "#F6E6E3", display: "block" }}>
                  <span style={{ display: "block", width: "56%", height: "5px", borderRadius: "5px", background: "#4A111D" }}></span>
                </span>
                {" "}
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                  5 de 9 lecciones
                </span>
                {" "}
              </div>
              <div style={{ display: "flex", flexDirection: "column", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px" }}>
                <a href={"/portal/programas/proceso-de-visa/clase-1"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    1 Bienvenida
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    1:40
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-2"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    2 Elige tu escuela y aplica
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    3:50
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-3"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    3 Tarifa SEVIS
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    3:16
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-4"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    4 DS-160
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    3:12
                  </span>
                </a>
                <div style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", background: "#F6E6E3", fontWeight: "600" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="#4A111D">
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    5 Paga y agenda tu cita
                  </span>
                  <span>
                    3:00
                  </span>
                </div>
                <a href={"/portal/programas/proceso-de-visa/clase-6"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ width: "18px", height: "18px", borderRadius: "50%", border: "2px solid #C79AA2", boxSizing: "border-box", flex: "none" }}></span>
                  <span style={{ flex: "1" }}>
                    6 Tu entrevista
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    3:12
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-7"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ width: "18px", height: "18px", borderRadius: "50%", border: "2px solid #C79AA2", boxSizing: "border-box", flex: "none" }}></span>
                  <span style={{ flex: "1" }}>
                    7 Las preguntas del cónsul
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    3:05
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-8"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ width: "18px", height: "18px", borderRadius: "50%", border: "2px solid #C79AA2", boxSizing: "border-box", flex: "none" }}></span>
                  <span style={{ flex: "1" }}>
                    8 Si te niegan la visa
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    2:38
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-9"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ width: "18px", height: "18px", borderRadius: "50%", border: "2px solid #C79AA2", boxSizing: "border-box", flex: "none" }}></span>
                  <span style={{ flex: "1" }}>
                    9 Prepara tu viaje
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    2:49
                  </span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
