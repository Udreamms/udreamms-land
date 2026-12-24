"use client";

import { medio } from "@/config/medios";
import "./HomeV6.css";
import FormularioV6 from "./FormularioV6";

export default function HomeV6() {
  return (
    <div className="dc-HomeV6">
      <div style={{ width: "100%", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px" }}>
        <header style={{ padding: "18px 24px", background: "#4A111D", borderBottom: "1px solid #6A1E2D" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
            <div>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "12px", color: "#FBF6F4" }} aria-label="Udreamms">
                <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "40px", height: "40px", flex: "none" }}>
                  <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
                  <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
                </svg>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "18px", letterSpacing: "0.28em", lineHeight: "1" }}>
                  UDREAMMS
                </span>
              </span>
            </div>
            <nav style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px" }}>
              {" "}
              <a className="hide-sm" href={"/"} style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "600" }}>
                Inicio
              </a>
              {" "}
              <a className="hide-sm" href={"/visa"} style={{ color: "#F6E6E3", textDecoration: "none", fontSize: "15px", fontWeight: "500" }}>
                Visa de estudiante
              </a>
              {" "}
              <a className="hide-sm" href={"/libro"} style={{ color: "#F6E6E3", textDecoration: "none", fontSize: "15px", fontWeight: "500" }}>
                Libro digital
              </a>
              {" "}
              <a href={"#evaluacion"} style={{ background: "#F8CCD7", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "15px", padding: "12px 20px", borderRadius: "999px" }}>
                Agenda tu asesoría gratis
              </a>
              {" "}
            </nav>
          </div>
        </header>
        <section id="inicio" style={{ background: "#FBF6F4", padding: "88px 24px 72px" }}>
          <div style={{ maxWidth: "1080px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "22px", textAlign: "center" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#99182A", fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#99182A" }}></span>
              Visa de estudiante F-1
            </div>
            <h1 style={{ margin: "0", maxWidth: "920px", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "64px", lineHeight: "1.02", letterSpacing: "-1.8px", color: "#2A1418" }}>
              {"Todo lo que necesitas para "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                estudiar en Estados Unidos
              </em>
              , en un solo lugar.
            </h1>
            <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.55", color: "#5A4448" }}>
              Llevamos 3 años acompañando a personas como tú.
            </p>
            <div style={{ width: "100%", marginTop: "18px" }}>
              <video src={medio("b1f7ad9a6f092fdea4a04262c4bc4c68")} poster={medio("44065a4412a94d616e526e2d72bc108e")} controls playsInline preload="metadata" aria-label="Video de Uli: qué es Udreamms y las 4 etapas" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "28px", background: "#2A1418", boxShadow: "0 24px 60px rgba(74,17,29,0.18)" }} />
            </div>
          </div>
        </section>
        <section id="evaluacion" style={{ background: "#FBF6F4", padding: "24px 24px 16px" }}>
          <div style={{ maxWidth: "1080px", margin: "0 auto", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "32px", padding: "56px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "48px" }}>
            <div style={{ flex: "1 1 380px", maxWidth: "460px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#99182A" }}>
                Asesoría gratis · 25 minutos
              </p>
              <h2 style={{ margin: "0", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "48px", lineHeight: "1.05", letterSpacing: "-1px", color: "#2A1418" }}>
                {"¿Quieres saber si estás "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  listo?
                </em>
              </h2>
              <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>
                    Revisamos tu perfil con honestidad.
                  </span>
                </li>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>
                    Te decimos si estás listo para aplicar y qué hacer primero.
                  </span>
                </li>
                <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>
                    Sin costo y por videollamada.
                  </span>
                </li>
              </ul>
            </div>
            <div style={{ flex: "0 1 440px", width: "100%", maxWidth: "440px" }}>
              <FormularioV6 />
            </div>
          </div>
        </section>
        <section id="proyecto" style={{ padding: "112px 24px 56px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px", position: "relative", zIndex: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "700px" }}>
                <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#2A1418" }}>
                  Tu proyecto completo
                </p>
                <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "60px", lineHeight: "1.04", letterSpacing: "-1.2px" }}>
                  {"Mucho más que "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                    una visa.
                  </em>
                </h2>
              </div>
              <p style={{ fontSize: "18px", lineHeight: "1.55", color: "#5A4448", maxWidth: "440px" }}>
                Te acompañamos desde que empiezas a soñarlo en tu país hasta tus primeros meses como estudiante en EE. UU.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                    Etapa 1
                  </span>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "26px", lineHeight: "1.15" }}>
                  Antes de aplicar
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.45", color: "#5A4448" }}>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Evaluación de tu perfil, gratis
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Te decimos con honestidad si estás listo
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Libro digital, si prefieres hacerlo solo
                    </span>
                  </span>
                  {" "}
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                    Etapa 2
                  </span>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 3h9l4 4v14H6z" />
                    <path d="M14 3v5h5" />
                    <path d="M9 13h7M9 17h5" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "26px", lineHeight: "1.15" }}>
                  Tu visa
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.45", color: "#5A4448" }}>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Aplicamos a tu mejor escuela de inglés
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      I-20 y documentos para la embajada
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      3 simulaciones de entrevista en español
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Tu portal Udreamms para seguir cada paso de tu proceso
                    </span>
                  </span>
                  {" "}
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                    Etapa 3
                  </span>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 16l20-6-2-3-7 2-5-5-2 1 3 5-5 2-2-2-1 1z" />
                    <path d="M3 21h18" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "26px", lineHeight: "1.15" }}>
                  Tu llegada
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.45", color: "#5A4448" }}>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Te recibimos en el aeropuerto
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Te ayudamos a encontrar tu vivienda
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Guía para tu banco, celular y licencia de conducir
                    </span>
                  </span>
                  {" "}
                </div>
              </div>
              <div style={{ background: "#F6E6E3", borderRadius: "24px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                    Etapa 4
                  </span>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 11l9-7 9 7v9H3z" />
                    <path d="M10 20v-6h4v6" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "26px", lineHeight: "1.15" }}>
                  Tu vida de estudiante
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.45", color: "#5A4448" }}>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Lo esencial para comenzar tu nueva etapa: abrir tu cuenta bancaria, sacar tu licencia de conducir y tu chip de celular
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Mentoría 1 a 1 en tu primer mes
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Te impulsamos a crecer y aprovechar al máximo tu etapa de estudiante
                    </span>
                  </span>
                  {" "}
                </div>
              </div>
            </div>
            <p style={{ fontSize: "13px", color: "#5A4448" }}>
              Lo que incluye cada etapa depende de tu plan.
            </p>
          </div>
        </section>
        <section style={{ padding: "0 24px", marginBottom: "104px", borderTop: "1px solid #EBD9D6", borderBottom: "1px solid #EBD9D6" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0" }}>
            <div style={{ padding: "40px 24px", display: "flex", flexDirection: "column", gap: "6px", borderRight: "1px solid #EBD9D6" }}>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "56px", fontWeight: "600", letterSpacing: "-1.5px", color: "#4A111D" }}>
                +100
              </span>
              {" "}
              <span style={{ fontSize: "15px", color: "#4A111D" }}>
                estudiantes aprobados
              </span>
              {" "}
            </div>
            <div style={{ padding: "40px 24px", display: "flex", flexDirection: "column", gap: "6px", borderRight: "1px solid #EBD9D6" }}>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "56px", fontWeight: "600", letterSpacing: "-1.5px", color: "#4A111D" }}>
                3 años
              </span>
              {" "}
              <span style={{ fontSize: "15px", color: "#4A111D" }}>
                ayudando a estudiantes
              </span>
              {" "}
            </div>
            <div style={{ padding: "40px 24px", display: "flex", flexDirection: "column", gap: "6px", borderRight: "1px solid #EBD9D6" }}>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "56px", fontWeight: "600", letterSpacing: "-1.5px", color: "#4A111D" }}>
                4
              </span>
              {" "}
              <span style={{ fontSize: "15px", color: "#4A111D" }}>
                escuelas de inglés aliadas
              </span>
              {" "}
            </div>
            <div style={{ padding: "40px 24px", display: "flex", flexDirection: "column", gap: "6px", borderRight: "1px solid #EBD9D6" }}>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "56px", fontWeight: "600", letterSpacing: "-1.5px", color: "#4A111D" }}>
                +8
              </span>
              {" "}
              <span style={{ fontSize: "15px", color: "#4A111D" }}>
                estados
              </span>
              {" "}
            </div>
            <div style={{ padding: "40px 24px", display: "flex", flexDirection: "column", gap: "6px" }}>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "56px", fontWeight: "600", letterSpacing: "-1.5px", color: "#4A111D" }}>
                Oficiales
              </span>
              {" "}
              <span style={{ fontSize: "15px", color: "#4A111D" }}>
                agentes de escuelas de inglés
              </span>
              {" "}
            </div>
          </div>
        </section>
        <section id="galeria" style={{ padding: "0 24px 112px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
            <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "14px", alignItems: "center" }}>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px", color: "#2A1418", margin: "0" }}>
                {"Vive la aventura de ser "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  estudiante internacional
                </em>
              </h2>
              <p style={{ fontSize: "18px", color: "#5A4448", margin: "0", maxWidth: "620px" }}>
                Campus, partidos, playas y amigos de todo el mundo. El próximo puedes ser tú.
              </p>
            </div>
            <div style={{ columnCount: "4", columnGap: "16px", columnWidth: "240px" }}>
              <img src={medio("2568b63937455c85d390a9b21b6b786e")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("38574268937710040ebd922f018521ad")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("062f9231bae61ba97597a07d8e24c41e")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("ba3664dbff7171b8913d99767fea717b")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("b10029cbc68002361397b3b65984f4b1")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("0b73abfe53545e1af58c4217d5752af3")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("213bcb1481a365a215f0ad4d8b00b91a")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("8cb195356d8febfc6b93d88005c27566")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("a593a72f70ef75c3d688f3da61955aaf")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("df3b257c4d38e11fcae653c0c75a8a8a")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("f02413e1bfebe95644e09e445f65b094")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("e5b1cfa6edbdc8935c5e56abab606232")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("3df61a4c907ec717ec0fc0f5e7a0ad43")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("1dfcaca12337436eb434d14654081848")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
              <img src={medio("5ac4e5f7ab60107d669cf768829d2b6b")} alt="Estudiantes en Estados Unidos" style={{ width: "100%", display: "block", borderRadius: "20px", margin: "0 0 16px", breakInside: "avoid" }} />
            </div>
          </div>
        </section>
        <section id="como" style={{ padding: "0 24px 112px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
            <div style={{ flex: "1 1 460px", display: "flex", flexDirection: "column", gap: "36px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#2A1418" }}>
                  Cómo empezamos
                </p>
                <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px" }}>
                  {"Tu visa de estudiante en "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                    3 pasos
                  </em>
                </h2>
                <p style={{ fontSize: "18px", lineHeight: "1.55", color: "#5A4448" }}>
                  No necesitas saber nada del proceso. Nosotros te guiamos.
                </p>
                {" "}
                <a href={"/visa"} style={{ alignSelf: "flex-start", color: "#99182A", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
                  Conoce todo sobre la visa de estudiante →
                </a>
                {" "}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                <div style={{ display: "flex", gap: "20px", padding: "22px 0", borderTop: "1px solid #EBD9D6" }}>
                  {" "}
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", color: "#2A1418", width: "40px", flex: "0 0 40px" }}>
                    01
                  </span>
                  {" "}
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h3 style={{ fontSize: "20px", fontWeight: "600" }}>
                      Déjanos tus datos.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                      Y responde 4 preguntas rápidas para saber si calificas.
                    </p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "20px", padding: "22px 0", borderTop: "1px solid #EBD9D6" }}>
                  {" "}
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", color: "#2A1418", width: "40px", flex: "0 0 40px" }}>
                    02
                  </span>
                  {" "}
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h3 style={{ fontSize: "20px", fontWeight: "600" }}>
                      Asesoría gratis de 25 minutos.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                      Revisamos tu perfil con honestidad y te decimos si estás listo para aplicar.
                    </p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "20px", padding: "22px 0", borderTop: "1px solid #EBD9D6", borderBottom: "1px solid #EBD9D6" }}>
                  {" "}
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", color: "#2A1418", width: "40px", flex: "0 0 40px" }}>
                    03
                  </span>
                  {" "}
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h3 style={{ fontSize: "20px", fontWeight: "600" }}>
                      Te preparamos.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                      Escuela, I-20, documentos y 3 simulaciones de entrevista. Sigues cada avance en tu portal.
                    </p>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
                {" "}
                <a href={"#evaluacion"} style={{ background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "16px", padding: "16px 26px", borderRadius: "999px" }}>
                  Agenda tu asesoría gratis
                </a>
                {" "}
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontStyle: "italic", fontSize: "19px", color: "#5A4448" }}>
                  Y cuando te aprueban, seguimos contigo.
                </span>
                {" "}
              </div>
            </div>
            <div style={{ flex: "1 1 480px", background: "#F6E6E3", borderRadius: "28px", padding: "40px", boxSizing: "border-box" }}>
              <video src={medio("a1ec1ca2c86c87f3bef6acfc1a455d8c")} poster={medio("9b007189c2a010cfcede366bd33317a4")} autoPlay muted loop playsInline aria-label="Así se ve tu portal Udreamms por dentro" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "18px", background: "#2A1418" }} />
              <p style={{ fontSize: "14px", fontWeight: "600", color: "#2A1418", textAlign: "center", paddingTop: "16px", margin: "0" }}>
                Así se ve tu portal Udreamms
              </p>
            </div>
          </div>
        </section>
        <section id="planes" style={{ background: "#FFFFFF", padding: "104px 24px 96px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "680px" }}>
                <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#2A1418" }}>
                  Planes
                </p>
                <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px" }}>
                  {"Un plan para cada etapa de "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                    tu proyecto
                  </em>
                </h2>
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.55", color: "#5A4448", maxWidth: "420px" }}>
                Hazlo tú mismo con nuestro programa paso a paso, o deja que el equipo Udreamms lo haga por ti. Tú eliges.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px", alignItems: "stretch" }}>
              <div style={{ border: "1px solid #EBD9D6", borderRadius: "24px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px", background: "#FBF6F4", color: "#2A1418" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#2A1418", background: "#F6E6E3", padding: "5px 10px", borderRadius: "999px" }}>
                  Si te estás preparando
                </span>
                {" "}
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "30px", color: "#2A1418" }}>
                  Prepárate
                </h3>
                {" "}
                <span style={{ fontSize: "15px", color: "#5A4448" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "40px", color: "#2A1418" }}>
                    $9.99
                  </span>
                  {" pago único"}
                </span>
                {" "}
                <span style={{ fontSize: "15px", color: "#5A4448", lineHeight: "1.5" }}>
                  Nuestro libro digital con cada paso de la visa y los enlaces oficiales del gobierno de EE. UU.
                </span>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px", lineHeight: "1.45", borderTop: "1px solid #EBD9D6", paddingTop: "16px" }}>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Libro digital: tu visa de estudiante en 30 días
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Enlaces oficiales para cada trámite
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      De regalo: Plan de 30 días imprimible
                    </span>
                  </span>
                </div>
                {" "}
                <a href={"#enlace-stripe-libro"} style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "center", height: "50px", borderRadius: "999px", border: "1.5px solid #4A111D", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
                  Comprar el libro
                </a>
                {" "}
              </div>
              <div style={{ border: "none", borderRadius: "24px", padding: "40px 32px", display: "flex", flexDirection: "column", gap: "16px", background: "#4A111D", color: "#FBF6F4", margin: "-20px 0", boxShadow: "0 30px 70px rgba(74,17,29,0.28)" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#4A111D", background: "#F8CCD7", padding: "5px 10px", borderRadius: "999px" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#4A111D" aria-hidden="true">
                    <path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z" />
                  </svg>
                  Más elegido
                </span>
                {" "}
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "34px", color: "#FBF6F4" }}>
                  Hazlo tú
                </h3>
                {" "}
                <span style={{ fontSize: "15px", color: "#F6E6E3" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "48px", color: "#FBF6F4" }}>
                    $47
                  </span>
                  {" pago único"}
                </span>
                {" "}
                <span style={{ fontSize: "15px", color: "#F6E6E3", lineHeight: "1.5" }}>
                  Todo el proceso de tu visa F-1 en video, actualizado para 2027.
                </span>
                {" "}
                <span style={{ fontSize: "13px", lineHeight: "1.45", color: "#F8CCD7", fontStyle: "italic" }}>
                  Es el mismo camino que sigue nuestro equipo, por una fracción del precio del plan Esencial.
                </span>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px", lineHeight: "1.45", borderTop: "1px solid #6A1E2D", paddingTop: "16px" }}>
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
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", lineHeight: "1.45", color: "#5A4448", background: "#F6E6E3", borderRadius: "16px", padding: "14px 16px" }}>
                  <span style={{ fontWeight: "600", color: "#2A1418" }}>
                    De regalo
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      El libro digital
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Plan de 30 días imprimible
                    </span>
                  </span>
                </div>
                {" "}
                <a href={"#enlace-stripe-programa"} style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", height: "56px", borderRadius: "999px", background: "#F8CCD7", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "17px" }}>
                  Empieza hoy
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A111D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <span style={{ alignSelf: "center", fontSize: "13px", color: "#F6E6E3" }}>
                  Pago seguro · Acceso inmediato
                </span>
                {" "}
              </div>
              <div style={{ border: "1px solid #EBD9D6", borderRadius: "24px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px", background: "#FBF6F4", color: "#2A1418" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#2A1418", background: "#F6E6E3", padding: "5px 10px", borderRadius: "999px" }}>
                  Lo hacemos por ti
                </span>
                {" "}
                <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontSize: "21px", lineHeight: "1.2", color: "#99182A" }}>
                  ¿Prefieres que lo hagamos por ti?
                </span>
                {" "}
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "30px", color: "#2A1418" }}>
                  Esencial
                </h3>
                {" "}
                <span style={{ fontSize: "15px", color: "#5A4448" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "40px", color: "#2A1418" }}>
                    $380
                  </span>
                  {" por persona"}
                </span>
                {" "}
                <span style={{ fontSize: "15px", color: "#5A4448", lineHeight: "1.5" }}>
                  El equipo Udreamms hace todo tu trámite y te prepara para la entrevista.
                </span>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px", lineHeight: "1.45", borderTop: "1px solid #EBD9D6", paddingTop: "16px" }}>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Escuela de inglés y aplicación
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      I-20 y documentos para la embajada
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      3 simulaciones de entrevista en vivo, 1 a 1
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Tu portal de seguimiento
                    </span>
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", lineHeight: "1.45", color: "#5A4448", background: "#F6E6E3", borderRadius: "16px", padding: "14px 16px" }}>
                  <span style={{ fontWeight: "600", color: "#2A1418" }}>
                    De regalo
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Inglés online con descuento
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Lista de documentos personalizada para tu cita
                    </span>
                  </span>
                </div>
                {" "}
                <a href={"#evaluacion"} style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "center", height: "50px", borderRadius: "999px", border: "1.5px solid #4A111D", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
                  Agenda tu asesoría gratis
                </a>
                {" "}
              </div>
              <div style={{ border: "1px solid #EBD9D6", borderRadius: "24px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px", background: "#FBF6F4", color: "#2A1418" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600", color: "#2A1418", background: "#F6E6E3", padding: "5px 10px", borderRadius: "999px" }}>
                  Hasta que llegas
                </span>
                {" "}
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "30px", color: "#2A1418" }}>
                  Llegada
                </h3>
                {" "}
                <span style={{ fontSize: "15px", color: "#5A4448" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "40px", color: "#2A1418" }}>
                    $449
                  </span>
                  {" por persona"}
                </span>
                {" "}
                <span style={{ fontSize: "15px", color: "#5A4448", lineHeight: "1.5" }}>
                  Todo lo de Esencial, más:
                </span>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px", lineHeight: "1.45", borderTop: "1px solid #EBD9D6", paddingTop: "16px" }}>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Vida en EE. UU.: los trámites para empezar tu etapa de estudiante
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Buscamos tu vivienda y hacemos la aplicación por ti
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Mentoría 1 a 1 cada semana tu primer mes
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      En Utah, te recibimos en el aeropuerto
                    </span>
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", lineHeight: "1.45", color: "#5A4448", background: "#F6E6E3", borderRadius: "16px", padding: "14px 16px" }}>
                  <span style={{ fontWeight: "600", color: "#2A1418" }}>
                    De regalo
                  </span>
                  <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#5A4448" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                    <span>
                      Inglés online con descuento
                    </span>
                  </span>
                </div>
                {" "}
                <a href={"#evaluacion"} style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "center", height: "50px", borderRadius: "999px", border: "1.5px solid #4A111D", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
                  Agenda tu asesoría gratis
                </a>
                {" "}
              </div>
            </div>
            <p style={{ fontSize: "15px", color: "#5A4448", textAlign: "center" }}>
              {"¿No sabes cuál elegir? "}
              <a href={"#evaluacion"} style={{ color: "#99182A", fontWeight: "600" }}>
                Agenda tu asesoría gratis de 25 minutos
              </a>
              {" y lo vemos juntos."}
            </p>
          </div>
        </section>
        <section id="ingles" style={{ padding: "0 24px 112px", background: "#FFFFFF" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", background: "#FBF6F4", border: "1px solid #EBD9D6", borderRadius: "28px", padding: "56px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center" }}>
            <div style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: "18px" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#2A1418" }}>
                Inglés online
              </p>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "44px", lineHeight: "1.08", letterSpacing: "-0.8px" }}>
                {"¿Quieres mejorar tu inglés "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  antes de viajar?
                </em>
              </h2>
              <p style={{ fontSize: "18px", lineHeight: "1.6", color: "#5A4448" }}>
                Clases online con profesores de nuestra escuela aliada en Nueva York, desde tu casa y a tu ritmo. Llegarás a Estados Unidos con ventaja.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "16px", lineHeight: "1.45" }}>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Primera clase gratis de 3 horas para conocer la dinámica
                  </span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Con descuento si eliges Esencial o Llegada
                  </span>
                </span>
              </div>
              {" "}
              <a href={"/visa#ingles"} style={{ alignSelf: "flex-start", background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "16px", padding: "16px 26px", borderRadius: "999px" }}>
                Pide tu primera clase gratis
              </a>
              {" "}
            </div>
            <div style={{ flex: "1 1 420px", maxWidth: "540px" }}>
              <video src={medio("f34243e4d0acf7b01fceec4eb1800437")} poster={medio("e4680f4677ad69cba3ee0edfe508bfd1")} controls playsInline preload="metadata" aria-label="Video de Uli: clases de inglés online" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "20px", background: "#2A1418" }} />
            </div>
          </div>
        </section>
        <section id="historias" style={{ padding: "112px 24px", background: "#4A111D", color: "#FBF6F4" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", alignItems: "center", textAlign: "center" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#F8CCD7" }}>
                Historias reales
              </p>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px", color: "#FBF6F4" }}>
                {"Ellos ya lo hicieron "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
                  realidad
                </em>
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ aspectRatio: "9 / 14", borderRadius: "22px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div data-picture-slot style={{ position: "absolute", inset: "0", background: "#6A1E2D", color: "#EBD9D6", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "120px", boxSizing: "border-box", fontSize: "13px" }}>
                    Video del estudiante
                  </div>
                  <div style={{ position: "relative", zIndex: "1", width: "64px", height: "64px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="#2A1418" aria-hidden="true">
                      <path d="M8 5l11 7-11 7z" />
                    </svg>
                  </div>
                  {" "}
                  <span style={{ position: "absolute", top: "16px", left: "16px", background: "#FFFFFF", color: "#2A1418", fontSize: "12px", fontWeight: "600", padding: "6px 10px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                    Visa aprobada
                  </span>
                  {" "}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "22px", lineHeight: "1.25", color: "#FBF6F4" }}>
                    “Siempre estuve tranquilo.”
                  </span>
                  <span style={{ fontSize: "14px", color: "#F1DFD1" }}>
                    Diego, Colombia · Hoy estudia en Utah
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ aspectRatio: "9 / 14", borderRadius: "22px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div data-picture-slot style={{ position: "absolute", inset: "0", background: "#6A1E2D", color: "#EBD9D6", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "120px", boxSizing: "border-box", fontSize: "13px" }}>
                    Video del estudiante
                  </div>
                  <div style={{ position: "relative", zIndex: "1", width: "64px", height: "64px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="#2A1418" aria-hidden="true">
                      <path d="M8 5l11 7-11 7z" />
                    </svg>
                  </div>
                  {" "}
                  <span style={{ position: "absolute", top: "16px", left: "16px", background: "#FFFFFF", color: "#2A1418", fontSize: "12px", fontWeight: "600", padding: "6px 10px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                    Visa aprobada
                  </span>
                  {" "}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "22px", lineHeight: "1.25", color: "#FBF6F4" }}>
                    “Gracias a ustedes pude sacar mi visa.”
                  </span>
                  <span style={{ fontSize: "14px", color: "#F1DFD1" }}>
                    Nicole, Ecuador · Hoy estudia en New Jersey
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ aspectRatio: "9 / 14", borderRadius: "22px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div data-picture-slot style={{ position: "absolute", inset: "0", background: "#6A1E2D", color: "#EBD9D6", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "120px", boxSizing: "border-box", fontSize: "13px" }}>
                    Video del estudiante
                  </div>
                  <div style={{ position: "relative", zIndex: "1", width: "64px", height: "64px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="#2A1418" aria-hidden="true">
                      <path d="M8 5l11 7-11 7z" />
                    </svg>
                  </div>
                  {" "}
                  <span style={{ position: "absolute", top: "16px", left: "16px", background: "#FFFFFF", color: "#2A1418", fontSize: "12px", fontWeight: "600", padding: "6px 10px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                    Visa aprobada
                  </span>
                  {" "}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "22px", lineHeight: "1.25", color: "#FBF6F4" }}>
                    “Estuvieron al pendiente incluso después de mi entrevista.”
                  </span>
                  <span style={{ fontSize: "14px", color: "#F1DFD1" }}>
                    Noelia · Hoy estudia en Utah
                  </span>
                </div>
              </div>
            </div>
            {" "}
            <a href={"#entrevista"} id="entrevista" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px", background: "#FFFFFF", border: "none", borderRadius: "24px", padding: "16px", textDecoration: "none", color: "#2A1418" }}>
              <div style={{ flex: "0 1 360px", width: "100%", aspectRatio: "16 / 9", borderRadius: "16px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div data-picture-slot style={{ position: "absolute", inset: "0", background: "#6A1E2D", color: "#EBD9D6", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "14px", boxSizing: "border-box", fontSize: "12px" }}>
                  Video de directores
                </div>
                <div style={{ position: "relative", zIndex: "1", width: "56px", height: "56px", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#2A1418" aria-hidden="true">
                    <path d="M8 5l11 7-11 7z" />
                  </svg>
                </div>
              </div>
              <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "8px", padding: "8px" }}>
                {" "}
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#2A1418" }}>
                  Desde las escuelas
                </span>
                {" "}
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "30px", lineHeight: "1.15" }}>
                  Directores de escuelas en Estados Unidos hablan de Udreamms
                </span>
                {" "}
                <span style={{ fontSize: "15px", color: "#5A4448" }}>
                  Entrevista completa · 9 minutos
                </span>
                {" "}
              </div>
            </a>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "28px" }}>
              {" "}
              <a href={"https://instagram.com"} style={{ fontWeight: "600", fontSize: "16px", color: "#FBF6F4" }}>
                Ver más historias en Instagram
              </a>
              {" "}
              <a href={"#evaluacion"} style={{ background: "#F8CCD7", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "16px", padding: "16px 26px", borderRadius: "999px" }}>
                Agenda tu asesoría gratis
              </a>
              {" "}
            </div>
          </div>
        </section>
        <section style={{ padding: "112px 16px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", background: "#F6E6E3", borderRadius: "28px", padding: "56px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" }}>
            <div style={{ flex: "0 0 88px", width: "88px", height: "88px", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                <path d="M8.5 12l2.5 2.5 4.5-5" />
              </svg>
            </div>
            <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "38px", lineHeight: "1.1", letterSpacing: "-0.8px" }}>
                {"Si te rechazan, "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  no te dejamos solo.
                </em>
              </h2>
              <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#5A4448" }}>
                Analizamos contigo el rechazo y te damos 2 simulaciones extra.
              </p>
            </div>
            <p style={{ flex: "1 1 280px", fontSize: "15px", lineHeight: "1.6", color: "#5A4448", borderLeft: "1px solid #EBD9D6", paddingLeft: "24px" }}>
              No prometemos la visa: la decide el cónsul. Lo que sí prometemos es prepararte para tu mejor oportunidad.
            </p>
          </div>
        </section>
        <section id="preguntas" style={{ padding: "0 24px 112px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "64px" }}>
            <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px" }}>
                {"Preguntas "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  frecuentes
                </em>
              </h2>
              <p style={{ fontSize: "17px", lineHeight: "1.55", color: "#5A4448" }}>
                Todo lo que necesitas saber del proceso, aquí.
              </p>
            </div>
            <div style={{ flex: "2 1 560px", display: "flex", flexDirection: "column" }}>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "22px 0" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "19px", fontWeight: "600" }}>
                  ¿Y si me rechazan la visa?
                  <span className="faq-plus" style={{ fontSize: "26px", fontWeight: "300", color: "#2A1418", transition: "transform .2s" }}>
                    +
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A4448", paddingTop: "12px" }}>
                  En la asesoría revisamos tu perfil antes de empezar: tus estudios, tu trabajo, tu familia y tus bienes en tu país. Si no estás listo, te lo decimos. Y si te rechazan, analizamos el rechazo contigo y te damos 2 simulaciones extra.
                </p>
              </details>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "22px 0" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "19px", fontWeight: "600" }}>
                  ¿Cuánto dinero necesito en el banco?
                  <span className="faq-plus" style={{ fontSize: "26px", fontWeight: "300", color: "#2A1418", transition: "transform .2s" }}>
                    +
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A4448", paddingTop: "12px" }}>
                  El mínimo es de $10,000 en tu estado de cuenta. No tienen que ser tuyos: puedes juntar hasta 3 patrocinadores, como tus padres o familiares.
                </p>
              </details>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "22px 0" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "19px", fontWeight: "600" }}>
                  ¿Necesito saber inglés?
                  <span className="faq-plus" style={{ fontSize: "26px", fontWeight: "300", color: "#2A1418", transition: "transform .2s" }}>
                    +
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A4448", paddingTop: "12px" }}>
                  No. Vas a estudiar inglés allá. Si quieres llegar con ventaja, puedes empezar con nuestras clases online.
                </p>
              </details>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "22px 0" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "19px", fontWeight: "600" }}>
                  ¿Son agentes oficiales?
                  <span className="faq-plus" style={{ fontSize: "26px", fontWeight: "300", color: "#2A1418", transition: "transform .2s" }}>
                    +
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A4448", paddingTop: "12px" }}>
                  Sí. Trabajamos directo con las escuelas y puedes confirmarlo con ellas.
                </p>
              </details>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "22px 0" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "19px", fontWeight: "600" }}>
                  ¿La asesoría tiene costo?
                  <span className="faq-plus" style={{ fontSize: "26px", fontWeight: "300", color: "#2A1418", transition: "transform .2s" }}>
                    +
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A4448", paddingTop: "12px" }}>
                  No. Son 25 minutos gratis con un agente, para personas que ya tienen pasaporte y estado de cuenta y quieren iniciar su proceso.
                </p>
              </details>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "22px 0" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "19px", fontWeight: "600" }}>
                  ¿Me ayudan cuando llego a Estados Unidos?
                  <span className="faq-plus" style={{ fontSize: "26px", fontWeight: "300", color: "#2A1418", transition: "transform .2s" }}>
                    +
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A4448", paddingTop: "12px" }}>
                  Sí, con el plan Llegada: te ayudamos a encontrar tu vivienda, te damos el kit para tu licencia de conducir, banco y celular, y una mentoría 1 a 1 cada semana tu primer mes. En Utah, te recibimos en el aeropuerto.
                </p>
              </details>
              <details style={{ borderTop: "1px solid #EBD9D6", borderBottom: "1px solid #EBD9D6", padding: "22px 0" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "19px", fontWeight: "600" }}>
                  ¿Puedo hacer el trámite solo?
                  <span className="faq-plus" style={{ fontSize: "26px", fontWeight: "300", color: "#2A1418", transition: "transform .2s" }}>
                    +
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A4448", paddingTop: "12px" }}>
                  {"Sí, con nuestro libro digital. "}
                  <a href={"/libro"}>
                    Conoce el libro
                  </a>
                </p>
              </details>
            </div>
          </div>
        </section>
        <section id="referidos" style={{ padding: "0 24px 96px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", background: "#F6E6E3", borderRadius: "28px", padding: "56px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "40px" }}>
            <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#2A1418" }}>
                Oportunidades Udreamms
              </p>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "44px", lineHeight: "1.08", letterSpacing: "-0.8px" }}>
                {"¿Conoces a alguien que sueña con estudiar en EE. UU.? "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  Recomiéndalo y gana.
                </em>
              </h2>
              <p style={{ fontSize: "18px", lineHeight: "1.6", color: "#5A4448", maxWidth: "640px" }}>
                Comparte tu enlace y ganan los dos. Con Hazlo tú, $10 de descuento para tu amigo y $10 para ti. Con Esencial o Llegada, $50 de descuento para tu amigo y $50 para ti.
              </p>
            </div>
            <div style={{ flex: "0 1 auto", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "10px" }}>
              {" "}
              <a href={"/referidos"} style={{ background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "16px", padding: "16px 26px", borderRadius: "999px" }}>
                Quiero recomendar
              </a>
              {" "}
              <span style={{ fontSize: "13px", color: "#5A4448" }}>
                Recibes tu enlace en menos de un minuto.
              </span>
              {" "}
            </div>
          </div>
        </section>
        <section style={{ padding: "0 16px 96px" }}>
          <div style={{ maxWidth: "1360px", margin: "0 auto", background: "#4A111D", color: "#FBF6F4", borderRadius: "28px", padding: "72px 56px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "48px", position: "relative", overflow: "hidden" }}>
            <div style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: "18px", position: "relative", zIndex: "1" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#F8CCD7" }}>
                Tu primer paso
              </p>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "60px", lineHeight: "1.04", letterSpacing: "-1.2px", color: "#FBF6F4" }}>
                {"¿Listo para vivir "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
                  esta aventura
                </em>
                ?
              </h2>
              <p style={{ fontSize: "18px", lineHeight: "1.55", color: "#F6E6E3", maxWidth: "460px" }}>
                Déjanos tus datos y agenda tu asesoría gratis de 25 minutos con un agente.
              </p>
            </div>
            <div style={{ flex: "0 1 440px", width: "100%", maxWidth: "440px", position: "relative", zIndex: "1" }}>
              <FormularioV6 />
            </div>
          </div>
        </section>
        <section id="lista" style={{ padding: "0 24px 72px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "40px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "28px" }}>
            <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "32px", lineHeight: "1.15" }}>
                ¿Ya estás en Estados Unidos?
              </h2>
              <p style={{ fontSize: "17px", lineHeight: "1.55", color: "#5A4448" }}>
                Estamos preparando algo para ti. Déjanos tu correo y sé de los primeros en saberlo.
              </p>
            </div>
            <form style={{ flex: "1 1 380px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <label style={{ flex: "1 1 220px", display: "flex", flexDirection: "column" }}>
                <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>
                  Correo
                </span>
                <input type="email" placeholder="tu@correo.com" style={{ height: "52px", border: "1.5px solid #EBD9D6", borderRadius: "999px", padding: "0 20px", fontSize: "16px", fontFamily: "inherit", color: "#2A1418", background: "#FFFFFF" }} />
              </label>
              {" "}
              <a href={"#lista"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "52px", padding: "0 28px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
                Avísame
              </a>
              {" "}
            </form>
          </div>
        </section>
        <footer style={{ padding: "56px 24px 64px", background: "#4A111D", color: "#F6E6E3" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "24px", fontSize: "15px" }}>
            {" "}
            <span style={{ display: "inline-flex", alignItems: "center", gap: "16px", color: "#FBF6F4" }} aria-label="Udreamms">
              <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "48px", height: "48px", flex: "none" }}>
                <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
                <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
              </svg>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", letterSpacing: "0.28em", lineHeight: "1" }}>
                UDREAMMS
              </span>
            </span>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px" }}>
              <a href={"/privacidad"} style={{ color: "#F6E6E3" }}>
                Política de privacidad
              </a>
              <a href={"/terminos"} style={{ color: "#F6E6E3" }}>
                Términos y reembolsos
              </a>
              <a href={"/visa"} style={{ color: "#F6E6E3" }}>
                Visa de estudiante
              </a>
              <a href={"/libro"} style={{ color: "#F6E6E3" }}>
                Libro digital
              </a>
              <a href={"#referidos"} style={{ color: "#F6E6E3" }}>
                Recomienda y gana
              </a>
              <span style={{ color: "#F8CCD7" }}>
                © 2027 Udreamms
              </span>
            </div>
          </div>
          <p style={{ maxWidth: "1240px", margin: "28px auto 0", paddingTop: "20px", borderTop: "1px solid #6A1E2D", fontSize: "13px", lineHeight: "1.6", color: "#D9B8BE" }}>
            Udreamms es una agencia privada de asesoría educativa. No es una entidad del gobierno de Estados Unidos ni de ningún consulado. La decisión final sobre tu visa siempre es del cónsul.
          </p>
        </footer>
        <div className="sticky-cta" style={{ position: "sticky", bottom: "0", padding: "12px 16px", background: "#FFFFFF", borderTop: "1px solid #EBD9D6", alignItems: "center", justifyContent: "space-between", gap: "12px", boxShadow: "0 -8px 24px rgba(20,24,58,0.08)" }}>
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "600" }}>
            Asesoría gratis · 25 min
          </span>
          {" "}
          <a href={"#evaluacion"} style={{ background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "15px", padding: "12px 18px", borderRadius: "999px" }}>
            Comenzar
          </a>
          {" "}
        </div>
      </div>
    </div>
  );
}
