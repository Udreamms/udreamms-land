"use client";

import { ENLACES, enlace } from "@/config/enlaces";
import { medio } from "@/config/medios";
import VideoYouTube from "@/ui2027/VideoYouTube";
import { TESTIMONIOS } from "@/config/videos";
import "./HomeReferidoCelular.css";
import FormularioV6 from "./FormularioV6";

export default function HomeReferidoCelular() {
  return (
    <div className="dc-HomeReferidoCelular">
      <div style={{ width: "100%", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px" }}>
        <div style={{ background: "#4A111D", color: "#FFFFFF", padding: "8px 16px", textAlign: "center", fontSize: "12px", fontWeight: "600" }}>
          Asesoría gratis de 25 minutos con un agente
        </div>
        <header style={{ background: "#4A111D", padding: "14px 20px", borderBottom: "1px solid #6A1E2D", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {" "}
          <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
            <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "32px", height: "32px", flex: "none" }}>
              <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
              <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
            </svg>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "15px", letterSpacing: "0.28em", color: "#FBF6F4" }}>
              UDREAMMS
            </span>
          </span>
          {" "}
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FBF6F4" strokeWidth="1.8" strokeLinecap="round" aria-label="Menú">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </header>
        <div style={{ background: "#F8CCD7", color: "#4A111D", padding: "12px 16px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "6px 10px", textAlign: "center", fontSize: "14px", lineHeight: "1.4" }}>
          <span>
            <span style={{ fontWeight: "700" }}>
              ✦ Diego te regaló un descuento:
            </span>
            {" $10 en Hazlo tú o $50 en Esencial y Llegada."}
          </span>
          <a href={"#planes"} style={{ fontWeight: "600", color: "#4A111D" }}>
            Ver mi descuento →
          </a>
        </div>
        <section id="evaluacion" style={{ background: "#4A111D", padding: "32px 20px 40px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7" }}></span>
            Visa de estudiante F-1
          </p>
          <h1 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "40px", lineHeight: "1.04", letterSpacing: "-1px", color: "#FFFFFF", margin: "0" }}>
            {"Todo lo que necesitas para "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
              estudiar en Estados Unidos
            </em>
            , en un solo lugar.
          </h1>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.5", color: "#F6E6E3" }}>
            Llevamos 3 años acompañando a personas como tú.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {" "}
            <span style={{ fontSize: "12px", fontWeight: "600", color: "#4A111D", background: "#F8CCD7", padding: "6px 10px", borderRadius: "999px" }}>
              +100 aprobados
            </span>
            {" "}
            <span style={{ fontSize: "12px", fontWeight: "600", color: "#FBF6F4", border: "1px solid #7A2A3A", padding: "6px 10px", borderRadius: "999px" }}>
              Agentes oficiales
            </span>
            {" "}
            <span style={{ fontSize: "12px", fontWeight: "600", color: "#FBF6F4", border: "1px solid #7A2A3A", padding: "6px 10px", borderRadius: "999px" }}>
              Gratis · 25 min
            </span>
            {" "}
          </div>
          <div style={{ marginTop: "6px" }}>
            <FormularioV6 />
          </div>
        </section>
        <section style={{ padding: "20px 20px 8px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: "16px", borderBottom: "1px solid #EBD9D6" }}>
            <div style={{ padding: "18px 4px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "36px", lineHeight: "1", color: "#4A111D" }}>
                +100
              </span>
              <span style={{ fontSize: "13px", color: "#5A4448" }}>
                estudiantes aprobados
              </span>
            </div>
            <div style={{ padding: "18px 4px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "36px", lineHeight: "1", color: "#4A111D" }}>
                3 años
              </span>
              <span style={{ fontSize: "13px", color: "#5A4448" }}>
                ayudando a estudiantes
              </span>
            </div>
            <div style={{ padding: "18px 4px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "36px", lineHeight: "1", color: "#4A111D" }}>
                4
              </span>
              <span style={{ fontSize: "13px", color: "#5A4448" }}>
                escuelas de inglés aliadas
              </span>
            </div>
            <div style={{ padding: "18px 4px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "36px", lineHeight: "1", color: "#4A111D" }}>
                +8
              </span>
              <span style={{ fontSize: "13px", color: "#5A4448" }}>
                estados
              </span>
            </div>
          </div>
          <p style={{ margin: "14px 0 0", fontSize: "13px", color: "#5A4448", textAlign: "center" }}>
            Agentes oficiales de escuelas de inglés
          </p>
        </section>
        <section style={{ padding: "48px 20px 8px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"Vive la aventura de ser "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              estudiante internacional
            </em>
          </h2>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.5", color: "#5A4448" }}>
            Campus, partidos, playas y amigos de todo el mundo. El próximo puedes ser tú.
          </p>
          <div style={{ columnCount: "2", columnGap: "10px" }}>
            <img src={medio("2568b63937455c85d390a9b21b6b786e")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "16px", margin: "0 0 10px", breakInside: "avoid" }} />
            <img src={medio("38574268937710040ebd922f018521ad")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "16px", margin: "0 0 10px", breakInside: "avoid" }} />
            <img src={medio("062f9231bae61ba97597a07d8e24c41e")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "16px", margin: "0 0 10px", breakInside: "avoid" }} />
            <img src={medio("ba3664dbff7171b8913d99767fea717b")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "16px", margin: "0 0 10px", breakInside: "avoid" }} />
            <img src={medio("b10029cbc68002361397b3b65984f4b1")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "16px", margin: "0 0 10px", breakInside: "avoid" }} />
            <img src={medio("0b73abfe53545e1af58c4217d5752af3")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "16px", margin: "0 0 10px", breakInside: "avoid" }} />
          </div>
        </section>
        <section id="como" style={{ padding: "48px 20px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase" }}>
            Cómo empezamos
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"Tu visa de estudiante "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              en 3 pasos
            </em>
          </h2>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.5", color: "#5A4448" }}>
            No necesitas saber nada del proceso. Nosotros te guiamos.
          </p>
          <div>
            <div style={{ display: "flex", gap: "16px", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#99182A" }}>
                01
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontWeight: "600", fontSize: "17px" }}>
                  Déjanos tus datos.
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Y responde 4 preguntas rápidas para saber si calificas.
                </span>
              </span>
            </div>
            <div style={{ display: "flex", gap: "16px", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#99182A" }}>
                02
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontWeight: "600", fontSize: "17px" }}>
                  Asesoría gratis de 25 minutos.
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Revisamos tu perfil con honestidad y te decimos si estás listo para aplicar.
                </span>
              </span>
            </div>
            <div style={{ display: "flex", gap: "16px", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#99182A" }}>
                03
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontWeight: "600", fontSize: "17px" }}>
                  Te preparamos.
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Escuela, I-20, documentos y 3 simulaciones de entrevista.
                </span>
              </span>
            </div>
          </div>
          <div style={{ position: "relative", width: "100%", aspectRatio: "4 / 3", borderRadius: "18px", overflow: "hidden", background: "linear-gradient(135deg, #4A111D 0%, #6A1E2D 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div data-picture-slot style={{ position: "absolute", inset: "0" }}></div>
            <span style={{ position: "absolute", top: "16px", left: "16px", display: "inline-flex", alignItems: "center", gap: "6px", background: "#FFFFFF", color: "#2A1418", fontSize: "12px", fontWeight: "600", padding: "6px 10px", borderRadius: "999px" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7" }}></span>
              Loop sin sonido
            </span>
            <div style={{ position: "relative", width: "56px", height: "56px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(10,2,4,0.35)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#4A111D" aria-hidden="true">
                <path d="M8 5l11 7-11 7z" />
              </svg>
            </div>
            <span style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", color: "#FBF6F4", fontSize: "14px", fontWeight: "600" }}>
              <span>
                Así se ve tu portal Udreamms
              </span>
              <span style={{ fontWeight: "500", color: "#F6E6E3" }}>
                0:20
              </span>
            </span>
          </div>
          {" "}
          <a href={"#evaluacion"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "999px", background: "#4A111D", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
            Agenda tu asesoría gratis
          </a>
          {" "}
        </section>
        <section id="historias" style={{ background: "#4A111D", padding: "48px 0 48px 20px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#F8CCD7" }}>
            Historias reales
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0", color: "#FBF6F4", paddingRight: "20px" }}>
            {"Ellos ya lo hicieron "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
              realidad
            </em>
          </h2>
          <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingRight: "20px" }}>
            <div style={{ flex: "0 0 230px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ aspectRatio: "9 / 14", borderRadius: "18px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
<VideoYouTube id={TESTIMONIOS[0]} titulo="Historia de un estudiante de Udreamms" />
                {" "}
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#2A1418", fontSize: "11px", fontWeight: "600", padding: "5px 9px", borderRadius: "999px" }}>
                  Visa aprobada
                </span>
                {" "}
                <div style={{ position: "relative", zIndex: 1, width: "54px", height: "54px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#2A1418" aria-hidden="true">
                    <path d="M8 5l11 7-11 7z" />
                  </svg>
                </div>
              </div>
              {" "}
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "19px", lineHeight: "1.25", color: "#FBF6F4" }}>
                “Siempre estuve tranquilo.”
              </span>
              <span style={{ fontSize: "13px", color: "#F1DFD1", marginTop: "-6px" }}>
                Diego, Colombia · Hoy estudia en Utah
              </span>
            </div>
            <div style={{ flex: "0 0 230px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ aspectRatio: "9 / 14", borderRadius: "18px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
<VideoYouTube id={TESTIMONIOS[1]} titulo="Historia de un estudiante de Udreamms" />
                {" "}
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#2A1418", fontSize: "11px", fontWeight: "600", padding: "5px 9px", borderRadius: "999px" }}>
                  Visa aprobada
                </span>
                {" "}
                <div style={{ position: "relative", zIndex: 1, width: "54px", height: "54px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#2A1418" aria-hidden="true">
                    <path d="M8 5l11 7-11 7z" />
                  </svg>
                </div>
              </div>
              {" "}
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "19px", lineHeight: "1.25", color: "#FBF6F4" }}>
                “Gracias a ustedes pude sacar mi visa.”
              </span>
              <span style={{ fontSize: "13px", color: "#F1DFD1", marginTop: "-6px" }}>
                Nicole, Ecuador · Hoy estudia en New Jersey
              </span>
            </div>
            <div style={{ flex: "0 0 230px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ aspectRatio: "9 / 14", borderRadius: "18px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
<VideoYouTube id={TESTIMONIOS[2]} titulo="Historia de un estudiante de Udreamms" />
                {" "}
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#2A1418", fontSize: "11px", fontWeight: "600", padding: "5px 9px", borderRadius: "999px" }}>
                  Visa aprobada
                </span>
                {" "}
                <div style={{ position: "relative", zIndex: 1, width: "54px", height: "54px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#2A1418" aria-hidden="true">
                    <path d="M8 5l11 7-11 7z" />
                  </svg>
                </div>
              </div>
              {" "}
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "19px", lineHeight: "1.25", color: "#FBF6F4" }}>
                “Estuvieron al pendiente incluso después de mi entrevista.”
              </span>
              <span style={{ fontSize: "13px", color: "#F1DFD1", marginTop: "-6px" }}>
                Noelia · Hoy estudia en Utah
              </span>
            </div>
          </div>
          <p style={{ margin: "0", fontSize: "13px", color: "#F1DFD1" }}>
            Desliza para ver más →
          </p>
          <div style={{ paddingRight: "20px" }}>
            <a href={"#evaluacion"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "999px", background: "#F8CCD7", color: "#4A111D", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
              Agenda tu asesoría gratis
            </a>
          </div>
        </section>
        <section id="proyecto" style={{ padding: "48px 20px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase" }}>
            Tu proyecto completo
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"Mucho más que "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              una visa.
            </em>
          </h2>
          <p style={{ margin: "0 0 4px", fontSize: "16px", lineHeight: "1.5", color: "#5A4448" }}>
            Te acompañamos desde que empiezas a soñarlo en tu país hasta tus primeros meses como estudiante en EE. UU.
          </p>
          <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", borderRadius: "18px", overflow: "hidden", background: "linear-gradient(135deg, #4A111D 0%, #6A1E2D 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div data-picture-slot style={{ position: "absolute", inset: "0" }}></div>
            <span style={{ position: "absolute", top: "16px", left: "16px", display: "inline-flex", alignItems: "center", gap: "6px", background: "#FFFFFF", color: "#2A1418", fontSize: "12px", fontWeight: "600", padding: "6px 10px", borderRadius: "999px" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7" }}></span>
              Video
            </span>
            <div style={{ position: "relative", width: "60px", height: "60px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(10,2,4,0.35)" }}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="#4A111D" aria-hidden="true">
                <path d="M8 5l11 7-11 7z" />
              </svg>
            </div>
            <span style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", color: "#FBF6F4", fontSize: "14px", fontWeight: "600" }}>
              <span>
                Un agente te explica las 4 etapas
              </span>
              <span style={{ fontWeight: "500", color: "#F6E6E3" }}>
                1:30
              </span>
            </span>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "14px", color: "#99182A" }}>
              Etapa 1
            </span>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "22px" }}>
              Antes de aplicar
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45" }}>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Evaluación de tu perfil, gratis
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Te decimos con honestidad si estás listo
                </span>
              </span>
            </span>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "14px", color: "#99182A" }}>
              Etapa 2
            </span>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "22px" }}>
              Tu visa
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45" }}>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Escuela de inglés, I-20 y documentos
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  3 simulaciones de entrevista en español
                </span>
              </span>
            </span>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "14px", color: "#99182A" }}>
              Etapa 3
            </span>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "22px" }}>
              Tu llegada
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45" }}>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Te ayudamos a encontrar tu vivienda
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Guía para banco, celular y licencia
                </span>
              </span>
            </span>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "14px", color: "#99182A" }}>
              Etapa 4
            </span>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "22px" }}>
              Tu vida de estudiante
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45" }}>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Tu plataforma Udreamms con videos paso a paso
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Mentoría 1 a 1 en tu primer mes
                </span>
              </span>
            </span>
          </div>
        </section>
        <section id="planes" style={{ background: "#FFFFFF", padding: "48px 0 48px 20px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase" }}>
            Planes
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0", paddingRight: "20px" }}>
            {"Un plan para cada etapa de "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              tu proyecto
            </em>
          </h2>
          <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#5A4448", paddingRight: "20px" }}>
            Hazlo tú mismo con nuestro programa paso a paso, o deja que el equipo Udreamms lo haga por ti. Tú eliges.
          </p>
          <div style={{ display: "flex", gap: "12px", overflowX: "auto", padding: "4px 20px 12px 0", alignItems: "stretch" }}>
            <div style={{ flex: "0 0 280px", boxSizing: "border-box", background: "#FBF6F4", color: "#2A1418", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ alignSelf: "flex-start", fontSize: "11px", fontWeight: "600", padding: "5px 10px", borderRadius: "999px", background: "#F6E6E3", color: "#2A1418" }}>
                Si te estás preparando
              </span>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px" }}>
                Prepárate
              </span>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "34px", fontWeight: "500" }}>
                {"$9.99 "}
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: "400", color: "#5A4448" }}>
                  pago único
                </span>
              </span>
              {" "}
              <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                Nuestro libro digital con cada paso de la visa y los enlaces oficiales del gobierno de EE. UU.
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45" }}>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Libro digital: tu visa de estudiante en 30 días
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Enlaces oficiales para cada trámite
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    De regalo: Plan de 30 días imprimible
                  </span>
                </span>
              </span>
              {" "}
              <a href={enlace(ENLACES.stripeLibro, "/libro")} style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "center", height: "48px", borderRadius: "999px", border: "1.5px solid #4A111D", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
                Comprar el libro
              </a>
              {" "}
            </div>
            <div style={{ flex: "0 0 290px", boxSizing: "border-box", background: "#4A111D", color: "#FBF6F4", border: "none", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 18px 40px rgba(74,17,29,0.25)" }}>
              {" "}
              <span style={{ alignSelf: "flex-start", fontSize: "11px", fontWeight: "600", padding: "5px 10px", borderRadius: "999px", background: "#F8CCD7", color: "#4A111D" }}>
                ★ Más elegido
              </span>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px" }}>
                Hazlo tú
              </span>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "40px", fontWeight: "500" }}>
                <span style={{ fontSize: "22px", color: "#D9B8BE", textDecoration: "line-through" }}>
                  $47
                </span>
                {" $37 "}
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: "400", color: "#F6E6E3" }}>
                  con tu descuento
                </span>
              </span>
              {" "}
              <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#F6E6E3" }}>
                Todo el proceso de tu visa F-1 en video, actualizado para 2027.
              </span>
              {" "}
              <span style={{ fontSize: "12.5px", lineHeight: "1.45", color: "#F8CCD7", fontStyle: "italic" }}>
                Es el mismo camino que sigue nuestro equipo, por una fracción del precio del plan Esencial.
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45" }}>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#FBF6F4" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    8 lecciones en video, actualizadas 2027
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#FBF6F4" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Cada enlace oficial del gobierno de EE. UU., justo en el paso donde lo necesitas
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#FBF6F4" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Las 12 preguntas del cónsul y lo que busca en cada una
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#FBF6F4" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Tu portal para seguir cada etapa
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#FBF6F4" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Actualizaciones gratis si el proceso cambia
                  </span>
                </span>
              </span>
              {" "}
              <div style={{ background: "#F6E6E3", borderRadius: "12px", padding: "12px 14px", fontSize: "13px", lineHeight: "1.5", color: "#2A1418" }}>
                <b>
                  De regalo:
                </b>
                {" el libro digital, plan de 30 días imprimible."}
              </div>
              {" "}
              <a href={enlace(ENLACES.stripeHazloTu, "#planes")} style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "center", height: "52px", borderRadius: "999px", background: "#F8CCD7", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "16px" }}>
                Empieza hoy →
              </a>
              {" "}
            </div>
            <div style={{ flex: "0 0 280px", boxSizing: "border-box", background: "#FBF6F4", color: "#2A1418", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ alignSelf: "flex-start", fontSize: "11px", fontWeight: "600", padding: "5px 10px", borderRadius: "999px", background: "#F6E6E3", color: "#2A1418" }}>
                Lo hacemos por ti
              </span>
              {" "}
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontSize: "19px", lineHeight: "1.2", color: "#99182A" }}>
                ¿Prefieres que lo hagamos por ti?
              </span>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px" }}>
                Esencial
              </span>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "34px", fontWeight: "500" }}>
                <span style={{ fontSize: "20px", color: "#8A7478", textDecoration: "line-through" }}>
                  $380
                </span>
                {" $330 "}
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: "400", color: "#5A4448" }}>
                  con tu descuento
                </span>
              </span>
              {" "}
              <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                El equipo Udreamms hace todo tu trámite y te prepara para la entrevista.
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45" }}>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Escuela de inglés y aplicación
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    I-20 y documentos para la embajada
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    3 simulaciones de entrevista en vivo, 1 a 1
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Tu portal de seguimiento
                  </span>
                </span>
              </span>
              {" "}
              <div style={{ background: "#F6E6E3", borderRadius: "12px", padding: "12px 14px", fontSize: "13px", lineHeight: "1.5", color: "#2A1418" }}>
                <b>
                  De regalo:
                </b>
                {" inglés online con descuento, lista de documentos personalizada para tu cita."}
              </div>
              {" "}
              <a href={"#evaluacion"} style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "center", height: "48px", borderRadius: "999px", border: "1.5px solid #4A111D", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
                Agenda tu asesoría gratis
              </a>
              {" "}
            </div>
            <div style={{ flex: "0 0 280px", boxSizing: "border-box", background: "#FBF6F4", color: "#2A1418", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ alignSelf: "flex-start", fontSize: "11px", fontWeight: "600", padding: "5px 10px", borderRadius: "999px", background: "#F6E6E3", color: "#2A1418" }}>
                Hasta que llegas
              </span>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px" }}>
                Llegada
              </span>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "34px", fontWeight: "500" }}>
                <span style={{ fontSize: "20px", color: "#8A7478", textDecoration: "line-through" }}>
                  $449
                </span>
                {" $399 "}
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: "400", color: "#5A4448" }}>
                  con tu descuento
                </span>
              </span>
              {" "}
              <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                Todo lo de Esencial, más:
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45" }}>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Vida en EE. UU.: los trámites para empezar tu etapa de estudiante
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Buscamos tu vivienda y hacemos la aplicación por ti
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Mentoría 1 a 1 cada semana tu primer mes
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    En Utah, te recibimos en el aeropuerto
                  </span>
                </span>
              </span>
              {" "}
              <div style={{ background: "#F6E6E3", borderRadius: "12px", padding: "12px 14px", fontSize: "13px", lineHeight: "1.5", color: "#2A1418" }}>
                <b>
                  De regalo:
                </b>
                {" inglés online con descuento."}
              </div>
              {" "}
              <a href={"#evaluacion"} style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "center", height: "48px", borderRadius: "999px", border: "1.5px solid #4A111D", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
                Agenda tu asesoría gratis
              </a>
              {" "}
            </div>
          </div>
          <p style={{ margin: "0", fontSize: "13px", color: "#5A4448" }}>
            Desliza para ver los 4 planes →
          </p>
          <p style={{ margin: "0", paddingRight: "20px", fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
            {"¿No sabes cuál elegir? "}
            <a href={"#evaluacion"} style={{ color: "#99182A", fontWeight: "600" }}>
              Agenda tu asesoría gratis
            </a>
            {" y lo vemos juntos."}
          </p>
        </section>
        <section id="ingles" style={{ background: "#FFFFFF", padding: "0 20px 48px" }}>
          <div style={{ background: "#FBF6F4", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "26px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase" }}>
              Inglés online
            </p>
            <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "30px", lineHeight: "1.1", letterSpacing: "-0.5px", margin: "0" }}>
              {"¿Quieres mejorar tu inglés "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                antes de viajar?
              </em>
            </h2>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
              Clases online con profesores de nuestra escuela aliada en Nueva York, desde tu casa y a tu ritmo.
            </p>
            {" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45" }}>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Primera clase gratis de 3 horas
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Con descuento en Esencial y Llegada
                </span>
              </span>
            </span>
            {" "}
            <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", borderRadius: "18px", overflow: "hidden", background: "linear-gradient(135deg, #4A111D 0%, #6A1E2D 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div data-picture-slot style={{ position: "absolute", inset: "0" }}></div>
              <span style={{ position: "absolute", top: "16px", left: "16px", display: "inline-flex", alignItems: "center", gap: "6px", background: "#FFFFFF", color: "#2A1418", fontSize: "12px", fontWeight: "600", padding: "6px 10px", borderRadius: "999px" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                Video
              </span>
              <div style={{ position: "relative", width: "60px", height: "60px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(10,2,4,0.35)" }}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="#4A111D" aria-hidden="true">
                  <path d="M8 5l11 7-11 7z" />
                </svg>
              </div>
              <span style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", color: "#FBF6F4", fontSize: "14px", fontWeight: "600" }}>
                <span>
                  Conoce a tu profesora de inglés
                </span>
                <span style={{ fontWeight: "500", color: "#F6E6E3" }}>
                  0:30
                </span>
              </span>
            </div>
            {" "}
            <a href={"/visa#ingles"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "52px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "16px" }}>
              Pide tu primera clase gratis
            </a>
            {" "}
          </div>
        </section>
        <section style={{ padding: "40px 20px 8px" }}>
          <div style={{ background: "#F6E6E3", borderRadius: "22px", padding: "26px 22px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "28px", lineHeight: "1.1", margin: "0" }}>
              {"Si te rechazan, "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                no te dejamos solo.
              </em>
            </h2>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
              Analizamos contigo el rechazo y te damos 2 simulaciones extra. No prometemos la visa: la decide el cónsul. Lo que sí prometemos es prepararte para tu mejor oportunidad.
            </p>
          </div>
        </section>
        <section id="preguntas" style={{ padding: "48px 20px", display: "flex", flexDirection: "column", gap: "8px" }}>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"Preguntas "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              frecuentes
            </em>
          </h2>
          <div style={{ borderTop: "1px solid #EBD9D6", marginTop: "12px" }}>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿Y si me rechazan la visa?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                En la asesoría revisamos tu perfil antes de empezar: tus estudios, tu trabajo, tu familia y tus bienes en tu país. Si no estás listo, te lo decimos. Y si te rechazan, analizamos el rechazo contigo y te damos 2 simulaciones extra.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿Cuánto dinero necesito en el banco?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                El mínimo es de $10,000 en tu estado de cuenta. No tienen que ser tuyos: puedes juntar hasta 3 patrocinadores, como tus padres o familiares.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿Necesito saber inglés?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                No. Vas a estudiar inglés allá. Si quieres llegar con ventaja, puedes empezar con nuestras clases online.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿Son agentes oficiales?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                Sí. Trabajamos directo con las escuelas y puedes confirmarlo con ellas.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿La asesoría tiene costo?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                No. Son 25 minutos gratis con un agente, para personas que ya tienen pasaporte y estado de cuenta y quieren iniciar su proceso.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿Me ayudan cuando llego a Estados Unidos?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                Sí, con el plan Llegada: vivienda, kit de licencia, banco y celular, y mentoría 1 a 1 tu primer mes. En Utah, te recibimos en el aeropuerto.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿Puedo hacer el trámite solo?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                Sí, con nuestro libro digital.
              </p>
            </details>
          </div>
        </section>
        <section id="referidos" style={{ padding: "8px 20px 40px" }}>
          <div style={{ background: "#F6E6E3", borderRadius: "22px", padding: "26px 22px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase" }}>
              Oportunidades Udreamms
            </p>
            <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "28px", lineHeight: "1.12", margin: "0" }}>
              {"¿Conoces a alguien que sueña con estudiar en EE. UU.? "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                Recomiéndalo y gana.
              </em>
            </h2>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
              Comparte tu enlace y ganan los dos. Con Hazlo tú, $10 de descuento para tu amigo y $10 para ti. Con Esencial o Llegada, $50 de descuento para tu amigo y $50 para ti.
            </p>
            {" "}
            <a href={"/referidos"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "50px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "16px" }}>
              Quiero recomendar
            </a>
            {" "}
            <span style={{ fontSize: "13px", color: "#5A4448", textAlign: "center" }}>
              Recibes tu enlace en menos de un minuto.
            </span>
            {" "}
          </div>
        </section>
        <section style={{ padding: "0 12px 40px" }}>
          <div style={{ background: "#4A111D", borderRadius: "24px", padding: "32px 16px 16px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#F8CCD7", padding: "0 8px" }}>
              Tu primer paso
            </p>
            <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0", color: "#FBF6F4", padding: "0 8px" }}>
              {"¿Listo para vivir "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
                esta aventura?
              </em>
            </h2>
            <p style={{ margin: "0 0 6px", fontSize: "15px", lineHeight: "1.5", color: "#F6E6E3", padding: "0 8px" }}>
              Déjanos tus datos y agenda tu asesoría gratis de 25 minutos con un agente.
            </p>
            <FormularioV6 />
          </div>
        </section>
        <section id="lista" style={{ padding: "0 20px 40px" }}>
          <div style={{ border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "22px" }}>
              ¿Ya estás en Estados Unidos?
            </span>
            {" "}
            <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
              Estamos preparando algo para ti. Déjanos tu correo y sé de los primeros en saberlo.
            </span>
            {" "}
            <input type="email" placeholder="tu@correo.com" aria-label="Correo" style={{ height: "48px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit" }} />
            {" "}
            <a href={"#lista"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "48px", borderRadius: "999px", background: "#4A111D", color: "#FFFFFF", fontWeight: "600", textDecoration: "none" }}>
              Avísame
            </a>
          </div>
        </section>
        <footer style={{ background: "#4A111D", padding: "32px 20px 96px", display: "flex", flexDirection: "column", gap: "16px", color: "#F6E6E3", fontSize: "14px" }}>
          {" "}
          <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
            <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "36px", height: "36px", flex: "none" }}>
              <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
              <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
            </svg>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "16px", letterSpacing: "0.28em", color: "#FBF6F4" }}>
              UDREAMMS
            </span>
          </span>
          {" "}
          <span style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
            <a href={"/visa"} style={{ color: "#F6E6E3" }}>
              Visa de estudiante
            </a>
            <a href={"/libro"} style={{ color: "#F6E6E3" }}>
              Libro digital
            </a>
            <a href={"#referidos"} style={{ color: "#F6E6E3" }}>
              Recomienda y gana
            </a>
            <a href={"/privacidad"} style={{ color: "#F6E6E3" }}>
              Política de privacidad
            </a>
            <a href={"/terminos"} style={{ color: "#F6E6E3" }}>
              Términos y reembolsos
            </a>
            <span style={{ color: "#F8CCD7" }}>
              © 2027 Udreamms
            </span>
          </span>
          <p style={{ margin: "0", paddingTop: "14px", borderTop: "1px solid #6A1E2D", fontSize: "12px", lineHeight: "1.55", color: "#D9B8BE" }}>
            Udreamms es una agencia privada de asesoría educativa. No es una entidad del gobierno de Estados Unidos ni de ningún consulado. La decisión final sobre tu visa siempre es del cónsul.
          </p>
        </footer>
        <div style={{ position: "sticky", bottom: "0", zIndex: "5", padding: "10px 14px", background: "#FFFFFF", borderTop: "1px solid #EBD9D6", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", boxShadow: "0 -8px 24px rgba(74,17,29,0.10)" }}>
          {" "}
          <span style={{ display: "flex", flexDirection: "column", fontSize: "12px", color: "#5A4448" }}>
            <b style={{ fontSize: "14px", color: "#2A1418" }}>
              Asesoría gratis
            </b>
            25 min con un agente
          </span>
          {" "}
          <a href={"#evaluacion"} style={{ background: "#4A111D", color: "#FFFFFF", textDecoration: "none", fontWeight: "600", fontSize: "15px", padding: "12px 18px", borderRadius: "999px" }}>
            Agendar
          </a>
        </div>
      </div>
    </div>
  );
}
