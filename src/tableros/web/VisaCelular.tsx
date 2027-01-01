"use client";

import RedesSociales from "@/ui2027/RedesSociales";
import { SeccionHistoriasCelular } from "@/ui2027/BloqueHistorias";
import { Fragment } from "react";
import { medio } from "@/config/medios";
import { enviarClaseIngles } from "@/ui2027/ingles";
import { DCLogic, css, useDC } from "@/ui2027/dc";
import "./VisaCelular.css";

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) { super(props); this.state = { level: null, sent: false }; }
renderVals() {
const s = this.state;
const L = ['Básico', 'Intermedio', 'Avanzado'];
const lvl = (on) => 'height: 46px; border-radius: 12px; font-size: 14px; font-weight: 500; font-family: inherit; cursor: pointer; ' + (on ? 'background: #4A111D; color: #FBF6F4; border: 1.5px solid #4A111D;' : 'background: #FFFFFF; color: #2A1418; border: 1.5px solid #EBD9D6;');
return {
levels: L.map((label, i) => ({ label, style: lvl(s.level === i), pick: () => this.setState({ level: i }) })),
send: () => this.setState({ sent: true }),
nivel: s.level === null ? "" : L[s.level],
sent: s.sent,
notSent: !s.sent
};
}
}

export default function VisaCelular() {
  const v: any = useDC(Logica);
  return (
    <div className="dc-VisaCelular">
      <div style={{ width: "100%", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px" }}>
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
        <section id="inicio" style={{ background: "#FBF6F4", padding: "36px 20px 8px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#99182A", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A" }}></span>
            Visa de estudiante F-1
          </p>
          <h1 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "36px", lineHeight: "1.06", letterSpacing: "-1px", color: "#2A1418", margin: "0" }}>
            {"Tu visa de estudiante es solo el primer paso. "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              Te acompañamos hasta verte crecer.
            </em>
          </h1>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.5", color: "#5A4448" }}>
            Requisitos, visa, viaje y tu vida de estudiante: estamos contigo en cada etapa. Empieza por la tuya.
          </p>
          <video src={medio("60b5cdcbbed9bb3663f91eb57a53e42a")} poster={medio("71c5dcd1ddce77d5287b97ebf5ff440e")} controls playsInline preload="metadata" aria-label="Video de Uli: las 4 etapas de tu camino como estudiante" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "18px", background: "#2A1418", boxShadow: "0 24px 60px rgba(74,17,29,0.18)" }} />
        </section>
        <section style={{ padding: "20px 16px 0", position: "relative", zIndex: "2" }}>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "20px 16px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 16px 40px rgba(74,17,29,0.10)" }}>
            {" "}
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", padding: "0 4px 4px" }}>
              ¿Por dónde empiezo?
            </span>
            <a href={"#etapa-1"} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "14px 16px", borderRadius: "14px", background: "#FBF6F4", border: "1px solid #EBD9D6", color: "#2A1418", textDecoration: "none" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "#99182A" }}>
                  Etapa 1
                </span>
                <span style={{ fontWeight: "500", fontSize: "16px" }}>
                  Requisitos y documentos
                </span>
              </span>
              <span style={{ color: "#99182A", fontWeight: "600" }}>
                →
              </span>
            </a>
            <a href={"#etapa-2"} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "14px 16px", borderRadius: "14px", background: "#FBF6F4", border: "1px solid #EBD9D6", color: "#2A1418", textDecoration: "none" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "#99182A" }}>
                  Etapa 2
                </span>
                <span style={{ fontWeight: "500", fontSize: "16px" }}>
                  Proceso de visa
                </span>
              </span>
              <span style={{ color: "#99182A", fontWeight: "600" }}>
                →
              </span>
            </a>
            <a href={"#etapa-3"} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "14px 16px", borderRadius: "14px", background: "#FBF6F4", border: "1px solid #EBD9D6", color: "#2A1418", textDecoration: "none" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "#99182A" }}>
                  Etapa 3
                </span>
                <span style={{ fontWeight: "500", fontSize: "16px" }}>
                  Preparativos de viaje
                </span>
              </span>
              <span style={{ color: "#99182A", fontWeight: "600" }}>
                →
              </span>
            </a>
            <a href={"#etapa-4"} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "14px 16px", borderRadius: "14px", background: "#FBF6F4", border: "1px solid #EBD9D6", color: "#2A1418", textDecoration: "none" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "#99182A" }}>
                  Etapa 4
                </span>
                <span style={{ fontWeight: "500", fontSize: "16px" }}>
                  Mi vida en Estados Unidos
                </span>
              </span>
              <span style={{ color: "#99182A", fontWeight: "600" }}>
                →
              </span>
            </a>
          </div>
        </section>
        <section id="etapas" style={{ padding: "48px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase" }}>
            Paso a paso
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"Las 4 etapas de "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              tu camino como estudiante
            </em>
          </h2>
          <p style={{ margin: "0 0 4px", fontSize: "16px", lineHeight: "1.5", color: "#5A4448" }}>
            Identifica en qué etapa estás antes de comenzar tu proceso.
          </p>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }}></span>
              <span id="etapa-1" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "14px", color: "#99182A", fontWeight: "500", scrollMarginTop: "90px" }}>
                Etapa 1
              </span>
            </span>
            {" "}
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px" }}>
              Prepárate
            </span>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55" }}>
              Para estudiar en Estados Unidos necesitas 2 requisitos: tu pasaporte y un estado de cuenta bancario.
            </p>
            {" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45", color: "#5A4448" }}>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Reúne tu pasaporte vigente
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Consigue tu estado de cuenta bancario, propio o de hasta 3 patrocinadores
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Empieza a aprender inglés
                </span>
              </span>
            </span>
            <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#4A111D", background: "#FBF6F4", borderRadius: "12px", padding: "12px 14px" }}>
              ¿Aún no cumples los requisitos? Udreamms te ayuda con clases de inglés online. Y mientras tanto, ganas $50 por cada amigo que refieras.
            </p>
            {" "}
            <a href={"#ingles"} style={{ fontWeight: "600", fontSize: "15px", color: "#99182A", textDecoration: "none" }}>
              Clases de inglés online →
            </a>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }}></span>
              <span id="etapa-2" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "14px", color: "#99182A", fontWeight: "500", scrollMarginTop: "90px" }}>
                Etapa 2
              </span>
            </span>
            {" "}
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px" }}>
              Tu visa
            </span>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55" }}>
              Ya tienes tu pasaporte y tu estado de cuenta bancario: estás listo para comenzar tu proceso.
            </p>
            {" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45", color: "#5A4448" }}>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Elegimos contigo tu escuela de inglés
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Preparamos tu I-20 y tus documentos para la embajada
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Practicas la entrevista del consulado en español
                </span>
              </span>
            </span>
            {" "}
            <a href={"/#evaluacion"} style={{ fontWeight: "600", fontSize: "15px", color: "#99182A", textDecoration: "none" }}>
              Agenda tu asesoría gratis →
            </a>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }}></span>
              <span id="etapa-3" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "14px", color: "#99182A", fontWeight: "500", scrollMarginTop: "90px" }}>
                Etapa 3
              </span>
            </span>
            {" "}
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px" }}>
              Tu llegada
            </span>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55" }}>
              Tu visa fue aprobada. Ahora te ayudamos a llegar a Estados Unidos sabiendo qué hacer.
            </p>
            {" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45", color: "#5A4448" }}>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Te ayudamos a buscar tu vivienda
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Te recibimos en el aeropuerto (en Utah)
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Kit de trámites esenciales: licencia de conducir, cuenta bancaria y celular
                </span>
              </span>
            </span>
            <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#4A111D", background: "#FBF6F4", borderRadius: "12px", padding: "12px 14px" }}>
              Próximamente: al aprobar tu visa, se desbloquea tu módulo Vida en EE. UU. con los trámites esenciales para tus primeros días.
            </p>
            {" "}
            <a href={"/#planes"} style={{ fontWeight: "600", fontSize: "15px", color: "#99182A", textDecoration: "none" }}>
              Ver el plan Llegada →
            </a>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }}></span>
              <span id="etapa-4" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "14px", color: "#99182A", fontWeight: "500", scrollMarginTop: "90px" }}>
                Etapa 4
              </span>
            </span>
            {" "}
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px" }}>
              Tu vida de estudiante · Próximamente
            </span>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55" }}>
              Entras a tu aula virtual Udreamms: una plataforma con contenido para aprovechar al máximo tu etapa de estudiante.
            </p>
            {" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", lineHeight: "1.45", color: "#5A4448" }}>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Videos paso a paso: licencia de conducir, banco y celular
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Entrevistas con directores de escuelas
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Herramientas para una mejor experiencia como estudiante internacional
                </span>
              </span>
            </span>
            <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#4A111D", background: "#FBF6F4", borderRadius: "12px", padding: "12px 14px" }}>
              Próximamente: Oportunidades Udreamms y una comunidad de estudiantes que ya están en Estados Unidos.
            </p>
            {" "}
            <a href={"/crear-cuenta"} style={{ fontWeight: "600", fontSize: "15px", color: "#99182A", textDecoration: "none" }}>
              Conoce el portal →
            </a>
          </div>
        </section>
        <section id="portal" style={{ padding: "48px 20px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase" }}>
            El portal Udreamms
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"Siempre sabrás "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              qué sigue.
            </em>
          </h2>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
            En tu portal Udreamms ves en qué etapa vas, qué te falta y todos tus recursos en un solo lugar. Y no termina con la visa: también encontrarás herramientas para tu etapa de estudiante y una comunidad de estudiantes como tú.
          </p>
          <video src={medio("a1ec1ca2c86c87f3bef6acfc1a455d8c")} poster={medio("9b007189c2a010cfcede366bd33317a4")} autoPlay muted loop playsInline aria-label="Así se ve tu portal Udreamms por dentro" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "18px", background: "#2A1418" }} />
          <div style={{ background: "#F6E6E3", borderRadius: "22px", padding: "16px" }}>
            <div style={{ background: "#FFFFFF", borderRadius: "16px", boxShadow: "0 16px 40px rgba(74,17,29,0.12)", overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 14px", borderBottom: "1px solid #EBD9D6" }}>
                <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }}>
                  <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#4A111D" strokeWidth="20" strokeLinecap="round" />
                  <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
                </svg>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "15px" }}>
                  Tu portal Udreamms
                </span>
              </div>
              <div style={{ padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ borderRadius: "12px", background: "#4A111D", color: "#FBF6F4", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "12px", color: "#F8CCD7" }}>
                    Etapa 1 · Completada
                  </span>
                  <span style={{ fontWeight: "600" }}>
                    Requisitos y documentos
                  </span>
                </div>
                <div style={{ borderRadius: "12px", background: "#4A111D", color: "#FBF6F4", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "12px", color: "#F8CCD7" }}>
                    Etapa 2 · Completada
                  </span>
                  <span style={{ fontWeight: "600" }}>
                    Proceso de visa
                  </span>
                </div>
                <div style={{ borderRadius: "12px", border: "2px solid #4A111D", padding: "14px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "12px", color: "#99182A", fontWeight: "600" }}>
                    Etapa 3 · En curso
                  </span>
                  <span style={{ fontWeight: "600" }}>
                    Preparativos de viaje
                  </span>
                  <div style={{ height: "6px", borderRadius: "999px", background: "#EBD9D6" }}>
                    <div style={{ width: "33%", height: "100%", borderRadius: "999px", background: "#4A111D" }}></div>
                  </div>
                  <span style={{ fontSize: "12px", color: "#5A4448" }}>
                    1 de 3 tareas
                  </span>
                </div>
                <div style={{ borderRadius: "12px", background: "#FBF6F4", padding: "14px", display: "flex", flexDirection: "column", gap: "4px", color: "#5A4448" }}>
                  <span style={{ fontSize: "12px" }}>
                    Etapa 4
                  </span>
                  <span style={{ fontWeight: "600" }}>
                    Mi vida en Estados Unidos
                  </span>
                </div>
              </div>
            </div>
          </div>
          <p style={{ margin: "0", fontSize: "12px", color: "#5A4448", textAlign: "center" }}>
            Aquí van las capturas reales del portal
          </p>
          {" "}
          <a href={"/crear-cuenta"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "16px" }}>
            Crea tu cuenta en el portal
          </a>
        </section>
        <SeccionHistoriasCelular agendar="/#evaluacion" />
        <section id="ingles" style={{ background: "#FFFFFF", padding: "48px 20px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase" }}>
            Inglés online
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"¿Aún no cumples los requisitos? "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              Usa este tiempo a tu favor.
            </em>
          </h2>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
            Mientras reúnes tu pasaporte y tu estado de cuenta, avanza con nuestro programa de inglés online con una escuela aliada en Nueva York. Llegarás a Estados Unidos con ventaja.
          </p>
          {" "}
          <span style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.45" }}>
            <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
              <span>
                Profesores de una escuela en Nueva York
              </span>
            </span>
            <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
              <span>
                Desde tu casa, a tu ritmo
              </span>
            </span>
            <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
              <span>
                Primera clase gratis de 3 horas para conocer la dinámica
              </span>
            </span>
          </span>
          {" "}
          <video src={medio("f34243e4d0acf7b01fceec4eb1800437")} poster={medio("e4680f4677ad69cba3ee0edfe508bfd1")} controls playsInline preload="metadata" aria-label="Video de Uli: clases de inglés online" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "18px", background: "#2A1418" }} />
          <div style={{ background: "#FBF6F4", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px 18px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {v.notSent && (<>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px" }}>
                  Pide tu primera clase gratis
                </span>
                {" "}
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
                  Nombre
                  <input type="text" name="nombre" autoComplete="name" required minLength={2} placeholder="Tu nombre" style={{ height: "50px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
                  WhatsApp
                  <input type="tel" name="whatsapp" autoComplete="tel" inputMode="tel" required placeholder={"+57 300 000 0000"} style={{ height: "50px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
                  Correo
                  <input type="email" name="correo" autoComplete="email" required placeholder="tu@correo.com" style={{ height: "50px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                {" "}
                <span style={{ fontSize: "14px", fontWeight: "600" }}>
                  ¿Cuál es tu nivel de inglés hoy?
                </span>
                {" "}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px" }}>
                  {(v.levels || []).map((l: any, i9: number) => (<Fragment key={i9}>
                    <button type="button" onClick={l.pick} style={css(l.style)}>
                      {l.label}
                    </button>
                  </Fragment>))}
                </div>
                <button type="button" onClick={(e) => enviarClaseIngles(e, v.nivel, v.send)} style={{ height: "54px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: "600", fontFamily: "inherit", cursor: "pointer" }}>
                  Quiero mi primera clase gratis
                </button>
              </div>
            </>)}
            {v.sent && (<>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "24px" }}>
                  ¡Listo! Te escribimos por WhatsApp.
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                  Un agente te contacta para conocer tu nivel y agendar tu primera clase gratis.
                </span>
              </div>
            </>)}
          </div>
        </section>
        <section style={{ background: "#4A111D", padding: "48px 20px", display: "flex", flexDirection: "column", gap: "14px", borderBottom: "1px solid #6A1E2D" }}>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0", color: "#FBF6F4" }}>
            {"¿Ya cumples los requisitos? "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
              Empecemos.
            </em>
          </h2>
          <p style={{ margin: "0 0 6px", fontSize: "16px", lineHeight: "1.5", color: "#F6E6E3" }}>
            Agenda tu asesoría gratis de 25 minutos. Revisamos tu perfil y te decimos con honestidad si estás listo para aplicar.
          </p>
          {" "}
          <a href={"/#evaluacion"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "999px", background: "#F8CCD7", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "16px" }}>
            Agenda tu asesoría gratis
          </a>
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
            <a href={"/"} style={{ color: "#F6E6E3" }}>
              Inicio
            </a>
            <a href={"/referidos"} style={{ color: "#F6E6E3" }}>
              Recomienda y gana
            </a>
            <a href={"/privacidad"} style={{ color: "#F6E6E3" }}>
              Política de privacidad
            </a>
            <a href={"/terminos"} style={{ color: "#F6E6E3" }}>
              Términos y reembolsos
            </a>
            <RedesSociales />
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
          <a href={"/#evaluacion"} style={{ background: "#4A111D", color: "#FFFFFF", textDecoration: "none", fontWeight: "600", fontSize: "15px", padding: "12px 18px", borderRadius: "999px" }}>
            Agendar
          </a>
        </div>
      </div>
    </div>
  );
}
