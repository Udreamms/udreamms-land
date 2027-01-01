"use client";

import RedesSociales from "@/ui2027/RedesSociales";
import { SeccionHistoriasEscritorio } from "@/ui2027/BloqueHistorias";
import { Fragment } from "react";
import { medio } from "@/config/medios";
import { enviarClaseIngles } from "@/ui2027/ingles";
import { DCLogic, css, useDC } from "@/ui2027/dc";
import "./Visa.css";

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) {
super(props);
this.state = { tab: 0, level: null, sent: false };
}
renderVals() {
const s = this.state;
const T = ['Etapas de tu proceso', 'Entrevistas con escuelas', 'Recursos para el estudiante'];
const L = ['Básico', 'Intermedio', 'Avanzado'];
const tabStyle = (on) => 'height: 48px; padding: 0 20px; border-radius: 999px; font-size: 15px; font-weight: 600; font-family: inherit; cursor: pointer; ' + (on ? 'background: #4A111D; color: #FBF6F4; border: 1.5px solid #4A111D;' : 'background: #FFFFFF; color: #4A111D; border: 1.5px solid #EBD9D6;');
const lvl = (on) => 'height: 46px; border-radius: 12px; font-size: 15px; font-weight: 500; font-family: inherit; cursor: pointer; ' + (on ? 'background: #4A111D; color: #FBF6F4; border: 1.5px solid #4A111D;' : 'background: #FFFFFF; color: #2A1418; border: 1.5px solid #EBD9D6;');
return {
tabs: T.map((label, i) => ({ label, style: tabStyle(s.tab === i), pick: () => this.setState({ tab: i }) })),
tabStages: s.tab === 0,
tabSchools: s.tab === 1,
tabResources: s.tab === 2,
levels: L.map((label, i) => ({ label, style: lvl(s.level === i), pick: () => this.setState({ level: i }) })),
send: () => this.setState({ sent: true }),
nivel: s.level === null ? "" : L[s.level],
sent: s.sent,
notSent: !s.sent
};
}
}

export default function Visa() {
  const v: any = useDC(Logica);
  return (
    <div className="dc-Visa">
      <div style={{ width: "100%", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px" }}>
        <header style={{ padding: "18px 24px", background: "#4A111D", borderBottom: "1px solid #6A1E2D" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
            {" "}
            <a href={"/"} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "12px", color: "#FBF6F4" }} aria-label="Udreamms, ir al inicio">
              <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "40px", height: "40px", flex: "none" }}>
                <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
                <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
              </svg>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "18px", letterSpacing: "0.28em", lineHeight: "1", color: "#FBF6F4" }}>
                UDREAMMS
              </span>
            </a>
            {" "}
            <nav style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px" }}>
              {" "}
              <a className="hide-sm" href={"/"} style={{ color: "#F6E6E3", textDecoration: "none", fontSize: "15px", fontWeight: "500" }}>
                Inicio
              </a>
              {" "}
              <a className="hide-sm" href={"/visa"} style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "600" }}>
                Visa de estudiante
              </a>
              {" "}
              <a className="hide-sm" href={"/libro"} style={{ color: "#F6E6E3", textDecoration: "none", fontSize: "15px", fontWeight: "500" }}>
                Libro digital
              </a>
              {" "}
              <a href={"/#evaluacion"} style={{ background: "#F8CCD7", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "15px", padding: "12px 20px", borderRadius: "999px" }}>
                Agenda tu asesoría gratis
              </a>
              {" "}
            </nav>
          </div>
        </header>
        <section id="inicio" style={{ background: "#FBF6F4", padding: "88px 24px 40px" }}>
          <div style={{ maxWidth: "1080px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "22px", textAlign: "center" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#99182A", fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#99182A" }}></span>
              Visa de estudiante F-1
            </div>
            <h1 style={{ margin: "0", maxWidth: "920px", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "60px", lineHeight: "1.04", letterSpacing: "-1.6px", color: "#2A1418" }}>
              {"Tu visa de estudiante es solo el primer paso. "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                Te acompañamos hasta verte crecer.
              </em>
            </h1>
            <p style={{ margin: "0", maxWidth: "640px", fontSize: "20px", lineHeight: "1.55", color: "#5A4448" }}>
              Requisitos, visa, viaje y tu vida de estudiante: estamos contigo en cada etapa. Empieza por la tuya.
            </p>
            <div style={{ width: "100%", marginTop: "18px" }}>
              <video src={medio("60b5cdcbbed9bb3663f91eb57a53e42a")} poster={medio("71c5dcd1ddce77d5287b97ebf5ff440e")} controls playsInline preload="metadata" aria-label="Video de Uli: las 4 etapas de tu camino como estudiante" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "28px", background: "#2A1418", boxShadow: "0 24px 60px rgba(74,17,29,0.18)" }} />
            </div>
          </div>
        </section>
        <section aria-label="¿Por dónde empiezo?" style={{ padding: "24px 24px 0", position: "relative", zIndex: "2" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "28px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", boxShadow: "0 20px 50px rgba(74,17,29,0.10)" }}>
            {" "}
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px" }}>
              ¿Por dónde empiezo?
            </span>
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "12px" }}>
              {" "}
              <a href={"#etapa-1"} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "12px", padding: "16px 18px", borderRadius: "16px", background: "#FBF6F4", border: "1px solid #EBD9D6", color: "#2A1418", textDecoration: "none" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "#99182A" }}>
                    Etapa 1
                  </span>
                  <span style={{ fontWeight: "500", fontSize: "16px", lineHeight: "1.3" }}>
                    Requisitos y documentos
                  </span>
                </span>
                <span style={{ color: "#99182A", fontWeight: "600" }}>
                  →
                </span>
              </a>
              {" "}
              <a href={"#etapa-2"} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "12px", padding: "16px 18px", borderRadius: "16px", background: "#FBF6F4", border: "1px solid #EBD9D6", color: "#2A1418", textDecoration: "none" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "#99182A" }}>
                    Etapa 2
                  </span>
                  <span style={{ fontWeight: "500", fontSize: "16px", lineHeight: "1.3" }}>
                    Proceso de visa
                  </span>
                </span>
                <span style={{ color: "#99182A", fontWeight: "600" }}>
                  →
                </span>
              </a>
              {" "}
              <a href={"#etapa-3"} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "12px", padding: "16px 18px", borderRadius: "16px", background: "#FBF6F4", border: "1px solid #EBD9D6", color: "#2A1418", textDecoration: "none" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "#99182A" }}>
                    Etapa 3
                  </span>
                  <span style={{ fontWeight: "500", fontSize: "16px", lineHeight: "1.3" }}>
                    Preparativos de viaje
                  </span>
                </span>
                <span style={{ color: "#99182A", fontWeight: "600" }}>
                  →
                </span>
              </a>
              {" "}
              <a href={"#etapa-4"} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "12px", padding: "16px 18px", borderRadius: "16px", background: "#FBF6F4", border: "1px solid #EBD9D6", color: "#2A1418", textDecoration: "none" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", color: "#99182A" }}>
                    Etapa 4
                  </span>
                  <span style={{ fontWeight: "500", fontSize: "16px", lineHeight: "1.3" }}>
                    Mi vida en Estados Unidos
                  </span>
                </span>
                <span style={{ color: "#99182A", fontWeight: "600" }}>
                  →
                </span>
              </a>
              {" "}
            </div>
          </div>
        </section>
        <section id="etapas" style={{ padding: "88px 24px 112px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div style={{ position: "relative", zIndex: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
                <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#2A1418" }}>
                  Paso a paso
                </p>
                <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px" }}>
                  {"Las 4 etapas de "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                    tu camino como estudiante
                  </em>
                </h2>
                <p style={{ fontSize: "18px", lineHeight: "1.55", color: "#5A4448" }}>
                  Identifica en qué etapa estás antes de comenzar tu proceso.
                </p>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(480px, 1fr))", gap: "20px" }}>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                  <span id="etapa-1" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#99182A", fontWeight: "500", scrollMarginTop: "120px" }}>
                    Etapa 1
                  </span>
                </div>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "30px", lineHeight: "1.15" }}>
                  Prepárate
                </h3>
                <p style={{ fontSize: "17px", lineHeight: "1.55", color: "#2A1418" }}>
                  Para estudiar en Estados Unidos necesitas 2 requisitos: tu pasaporte y un estado de cuenta bancario.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.45", color: "#5A4448" }}>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Reúne tu pasaporte vigente
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Consigue tu estado de cuenta bancario, propio o de hasta 3 patrocinadores
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Empieza a aprender inglés
                    </span>
                  </span>
                </div>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "#4A111D", background: "#FBF6F4", borderRadius: "14px", padding: "14px 16px" }}>
                  ¿Aún no cumples los requisitos? No te preocupes: Udreamms te ayuda con clases de inglés online. Y mientras tanto, ganas $50 por cada amigo que refieras.
                </p>
                {" "}
                <a href={"#ingles"} style={{ marginTop: "auto", fontWeight: "600", fontSize: "15px", color: "#99182A", textDecoration: "none" }}>
                  Clases de inglés online →
                </a>
                {" "}
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                  <span id="etapa-2" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#99182A", fontWeight: "500", scrollMarginTop: "120px" }}>
                    Etapa 2
                  </span>
                </div>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "30px", lineHeight: "1.15" }}>
                  Tu visa
                </h3>
                <p style={{ fontSize: "17px", lineHeight: "1.55", color: "#2A1418" }}>
                  Ya tienes tu pasaporte y tu estado de cuenta bancario: estás listo para comenzar tu proceso.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.45", color: "#5A4448" }}>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Elegimos contigo tu escuela de inglés
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Preparamos tu I-20 y tus documentos para la embajada
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Practicas la entrevista del consulado en español
                    </span>
                  </span>
                </div>
                {" "}
                <a href={"/#evaluacion"} style={{ marginTop: "auto", fontWeight: "600", fontSize: "15px", color: "#99182A", textDecoration: "none" }}>
                  Agenda tu asesoría gratis →
                </a>
                {" "}
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                  <span id="etapa-3" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#99182A", fontWeight: "500", scrollMarginTop: "120px" }}>
                    Etapa 3
                  </span>
                </div>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "30px", lineHeight: "1.15" }}>
                  Tu llegada
                </h3>
                <p style={{ fontSize: "17px", lineHeight: "1.55", color: "#2A1418" }}>
                  Tu visa fue aprobada. Ahora te ayudamos a llegar a Estados Unidos sabiendo qué hacer.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.45", color: "#5A4448" }}>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Te ayudamos a buscar tu vivienda
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Te recibimos en el aeropuerto (en Utah)
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Kit de trámites esenciales: licencia de conducir, cuenta bancaria y celular
                    </span>
                  </span>
                </div>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "#4A111D", background: "#FBF6F4", borderRadius: "14px", padding: "14px 16px" }}>
                  Próximamente: al aprobar tu visa, se desbloquea tu módulo Vida en EE. UU. con los trámites esenciales para tus primeros días.
                </p>
                {" "}
                <a href={"/#planes"} style={{ marginTop: "auto", fontWeight: "600", fontSize: "15px", color: "#99182A", textDecoration: "none" }}>
                  Ver el plan Llegada →
                </a>
                {" "}
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                  <span id="etapa-4" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#99182A", fontWeight: "500", scrollMarginTop: "120px" }}>
                    Etapa 4
                  </span>
                </div>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "30px", lineHeight: "1.15" }}>
                  Tu vida de estudiante · Próximamente
                </h3>
                <p style={{ fontSize: "17px", lineHeight: "1.55", color: "#2A1418" }}>
                  Entras a tu aula virtual Udreamms: una plataforma con contenido para aprovechar al máximo tu etapa de estudiante.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.45", color: "#5A4448" }}>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Videos paso a paso: licencia de conducir, banco y celular
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Entrevistas con directores de escuelas
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Herramientas para una mejor experiencia como estudiante internacional
                    </span>
                  </span>
                </div>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "#4A111D", background: "#FBF6F4", borderRadius: "14px", padding: "14px 16px" }}>
                  Próximamente: Oportunidades Udreamms y una comunidad de estudiantes que ya están en Estados Unidos.
                </p>
                {" "}
                <a href={"/crear-cuenta"} style={{ marginTop: "auto", fontWeight: "600", fontSize: "15px", color: "#99182A", textDecoration: "none" }}>
                  Conoce el portal →
                </a>
                {" "}
              </div>
            </div>
          </div>
        </section>
        <section id="portal" style={{ padding: "112px 24px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px", position: "relative", zIndex: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "700px" }}>
                <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#2A1418" }}>
                  El portal Udreamms
                </p>
                <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px" }}>
                  {"Siempre sabrás "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                    qué sigue.
                  </em>
                </h2>
              </div>
              <p style={{ fontSize: "18px", lineHeight: "1.55", color: "#5A4448", maxWidth: "440px" }}>
                En tu portal Udreamms ves en qué etapa vas, qué te falta y todos tus recursos en un solo lugar. Y no termina con la visa: también encontrarás herramientas para tu etapa de estudiante y una comunidad de estudiantes como tú.
              </p>
            </div>
            <div style={{ width: "100%", maxWidth: "960px", margin: "0 auto" }}>
              <video src={medio("a1ec1ca2c86c87f3bef6acfc1a455d8c")} poster={medio("9b007189c2a010cfcede366bd33317a4")} autoPlay muted loop playsInline aria-label="Así se ve tu portal Udreamms por dentro" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "24px", background: "#2A1418" }} />
            </div>
            <div style={{ background: "#F6E6E3", borderRadius: "28px", padding: "40px", boxSizing: "border-box" }}>
              <div style={{ background: "#FFFFFF", borderRadius: "20px", boxShadow: "0 24px 60px rgba(74,17,29,0.12)", overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px 18px", borderBottom: "1px solid #EBD9D6" }}>
                  <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "22px", height: "22px", flex: "none" }}>
                    <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#4A111D" strokeWidth="20" strokeLinecap="round" />
                    <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
                  </svg>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "16px" }}>
                    Tu portal Udreamms
                  </span>
                  {" "}
                </div>
                <div style={{ padding: "28px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
                  <div style={{ borderRadius: "16px", background: "#4A111D", color: "#FBF6F4", padding: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "13px", color: "#F8CCD7" }}>
                      Etapa 1 · Completada
                    </span>
                    <span style={{ fontWeight: "600", fontSize: "17px" }}>
                      Requisitos y documentos
                    </span>
                  </div>
                  <div style={{ borderRadius: "16px", background: "#4A111D", color: "#FBF6F4", padding: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "13px", color: "#F8CCD7" }}>
                      Etapa 2 · Completada
                    </span>
                    <span style={{ fontWeight: "600", fontSize: "17px" }}>
                      Proceso de visa
                    </span>
                  </div>
                  <div style={{ borderRadius: "16px", border: "2px solid #4A111D", padding: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "13px", color: "#99182A", fontWeight: "600" }}>
                      Etapa 3 · En curso
                    </span>
                    <span style={{ fontWeight: "600", fontSize: "17px" }}>
                      Preparativos de viaje
                    </span>
                    <div style={{ height: "6px", borderRadius: "999px", background: "#EBD9D6" }}>
                      <div style={{ width: "33%", height: "100%", borderRadius: "999px", background: "#4A111D" }}></div>
                    </div>
                    <span style={{ fontSize: "13px", color: "#5A4448" }}>
                      1 de 3 tareas
                    </span>
                  </div>
                  <div style={{ borderRadius: "16px", background: "#FBF6F4", padding: "20px", display: "flex", flexDirection: "column", gap: "8px", color: "#5A4448" }}>
                    <span style={{ fontSize: "13px" }}>
                      Etapa 4
                    </span>
                    <span style={{ fontWeight: "600", fontSize: "17px" }}>
                      Mi vida en Estados Unidos
                    </span>
                  </div>
                </div>
              </div>
              <p style={{ fontSize: "13px", color: "#5A4448", textAlign: "center", paddingTop: "16px" }}>
                Aquí van las capturas reales del portal
              </p>
              <div style={{ display: "flex", justifyContent: "center", paddingTop: "24px" }}>
                <a href={"/crear-cuenta"} style={{ background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "16px", padding: "16px 26px", borderRadius: "999px" }}>
                  Crea tu cuenta en el portal
                </a>
              </div>
            </div>
          </div>
        </section>
        <SeccionHistoriasEscritorio agendar="/#evaluacion" />
        <section id="ingles" style={{ background: "#FFFFFF", padding: "112px 24px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
            <div style={{ flex: "1 1 460px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#2A1418" }}>
                Inglés online
              </p>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px" }}>
                {"¿Aún no cumples los requisitos? "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  Usa este tiempo a tu favor.
                </em>
              </h2>
              <p style={{ fontSize: "18px", lineHeight: "1.6", color: "#5A4448" }}>
                Mientras reúnes tu pasaporte y tu estado de cuenta, avanza con nuestro programa de inglés online con una escuela aliada en Nueva York. Llegarás a Estados Unidos con ventaja.
              </p>
              <p style={{ fontSize: "18px", lineHeight: "1.5", fontWeight: "600", color: "#4A111D", display: "flex", gap: "10px", alignItems: "center" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none" }}></span>
                Habla con un agente y pide tu primera clase gratis.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px", lineHeight: "1.45", color: "#2A1418" }}>
                {" "}
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Profesores de una escuela en Nueva York
                  </span>
                </span>
                {" "}
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Desde tu casa, a tu ritmo
                  </span>
                </span>
                {" "}
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Primera clase gratis de 3 horas para conocer la dinámica
                  </span>
                </span>
                {" "}
              </div>
              <div style={{ maxWidth: "520px" }}>
                <video src={medio("f34243e4d0acf7b01fceec4eb1800437")} poster={medio("e4680f4677ad69cba3ee0edfe508bfd1")} controls playsInline preload="metadata" aria-label="Video de Uli: clases de inglés online" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "20px", background: "#2A1418" }} />
              </div>
            </div>
            <div style={{ flex: "1 1 420px", maxWidth: "480px", background: "#FBF6F4", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "32px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px" }}>
              {v.notSent && (<>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "26px" }}>
                    Pide tu primera clase gratis
                  </h3>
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
                    {(v.levels || []).map((l: any, i10: number) => (<Fragment key={i10}>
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
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "12px 0" }}>
                  <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "28px" }}>
                    ¡Listo! Te escribimos por WhatsApp.
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                    Un agente te contacta para conocer tu nivel y agendar tu primera clase gratis.
                  </p>
                </div>
              </>)}
            </div>
          </div>
        </section>
        <section style={{ background: "#4A111D", padding: "104px 24px", position: "relative", overflow: "hidden" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "32px", position: "relative", zIndex: "1" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "680px" }}>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px", color: "#FBF6F4" }}>
                {"¿Ya cumples los requisitos? "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
                  Empecemos.
                </em>
              </h2>
              <p style={{ fontSize: "18px", lineHeight: "1.55", color: "#F6E6E3" }}>
                Agenda tu asesoría gratis de 25 minutos. Revisamos tu perfil y te decimos con honestidad si estás listo para aplicar.
              </p>
            </div>
            {" "}
            <a href={"/#evaluacion"} style={{ background: "#F8CCD7", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "16px", padding: "16px 26px", borderRadius: "999px" }}>
              Agenda tu asesoría gratis
            </a>
            {" "}
          </div>
        </section>
        <footer style={{ padding: "56px 24px 64px", background: "#4A111D", color: "#F6E6E3", borderTop: "1px solid #6A1E2D" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "24px", fontSize: "15px" }}>
            {" "}
            <a href={"/"} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "16px", color: "#FBF6F4" }} aria-label="Udreamms, ir al inicio">
              <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "48px", height: "48px", flex: "none" }}>
                <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
                <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
              </svg>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", letterSpacing: "0.28em", lineHeight: "1", color: "#FBF6F4" }}>
                UDREAMMS
              </span>
            </a>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px" }}>
              <a href={"/privacidad"} style={{ color: "#F6E6E3" }}>
                Política de privacidad
              </a>
              <a href={"/terminos"} style={{ color: "#F6E6E3" }}>
                Términos y reembolsos
              </a>
              <a href={"/"} style={{ color: "#F6E6E3" }}>
                Inicio
              </a>
              <a href={"/libro"} style={{ color: "#F6E6E3" }}>
                Libro digital
              </a>
              <a href={"/referidos"} style={{ color: "#F6E6E3" }}>
                Recomienda y gana
              </a>
              <RedesSociales />
              <span style={{ color: "#F8CCD7" }}>
                © 2027 Udreamms
              </span>
            </div>
          </div>
          <p style={{ maxWidth: "1240px", margin: "28px auto 0", paddingTop: "20px", borderTop: "1px solid #6A1E2D", fontSize: "13px", lineHeight: "1.6", color: "#D9B8BE" }}>
            Udreamms es una agencia privada de asesoría educativa. No es una entidad del gobierno de Estados Unidos ni de ningún consulado. La decisión final sobre tu visa siempre es del cónsul.
          </p>
        </footer>
        <div className="sticky-cta" style={{ position: "sticky", bottom: "0", padding: "12px 16px", background: "#FFFFFF", borderTop: "1px solid #EBD9D6", alignItems: "center", justifyContent: "space-between", gap: "12px", boxShadow: "0 -8px 24px rgba(74,17,29,0.08)" }}>
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "600" }}>
            Asesoría gratis · 25 min
          </span>
          {" "}
          <a href={"/#evaluacion"} style={{ background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "15px", padding: "12px 18px", borderRadius: "999px" }}>
            Comenzar
          </a>
          {" "}
        </div>
      </div>
    </div>
  );
}
