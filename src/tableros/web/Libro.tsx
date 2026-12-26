"use client";

import VideoConPortada from "@/ui2027/VideoConPortada";
import { VIDEO_LIBRO, urlVideoPublico } from "@/config/medios";
import RedesSociales from "@/ui2027/RedesSociales";
import { BotonLibro, CasillaSimulaciones } from "@/ui2027/CompraLibro";
import { medio } from "@/config/medios";
import "./Libro.css";

export default function Libro() {
  return (
    <div className="dc-Libro">
      <div style={{ width: "100%", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px" }}>
        <header style={{ padding: "20px 24px", background: "#4A111D", borderBottom: "1px solid #6A1E2D" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
            {" "}
            <span style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}>
              <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "40px", height: "40px", flex: "none" }}>
                <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
                <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
              </svg>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "18px", letterSpacing: "0.28em", lineHeight: "1", color: "#FBF6F4" }}>
                UDREAMMS
              </span>
            </span>
            {" "}
            <span style={{ fontSize: "14px", color: "#F6E6E3" }}>
              Libro digital · Visa F-1
            </span>
            {" "}
          </div>
        </header>
        <section id="inicio" style={{ background: "#FBF6F4", padding: "88px 24px 96px" }}>
          <div style={{ maxWidth: "1080px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "22px", textAlign: "center" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#99182A", fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#99182A" }}></span>
              Libro digital
            </div>
            <h1 style={{ margin: "0", maxWidth: "920px", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "64px", lineHeight: "1.04", letterSpacing: "-1.6px", color: "#2A1418" }}>
              {"Saca tu visa de estudiante "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                por tu cuenta.
              </em>
            </h1>
            <p style={{ margin: "0", maxWidth: "680px", fontSize: "20px", lineHeight: "1.55", color: "#5A4448" }}>
              El proceso de la visa F-1 paso a paso, con los enlaces oficiales de cada trámite y un plan de 30 días imprimible de regalo. Para que avances a tu ritmo, sin perderte.
            </p>
            <div style={{ width: "100%", marginTop: "18px" }}>
              <VideoConPortada src={urlVideoPublico(VIDEO_LIBRO.video)} portada={VIDEO_LIBRO.portada} titulo="Mira el libro por dentro" style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", borderRadius: "28px", overflow: "hidden", background: "linear-gradient(135deg, #4A111D 0%, #6A1E2D 100%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 24px 60px rgba(74,17,29,0.18)" }}>
                <div data-picture-slot style={{ position: "absolute", inset: "0" }}></div>
                <span style={{ zIndex: 1, pointerEvents: "none", position: "absolute", top: "16px", left: "16px", display: "inline-flex", alignItems: "center", gap: "6px", background: "#FFFFFF", color: "#2A1418", fontSize: "12px", fontWeight: "600", padding: "6px 10px", borderRadius: "999px" }}>
                  <span style={{ zIndex: 1, pointerEvents: "none", width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                  Video de Uli
                </span>
                <div style={{ zIndex: 1, pointerEvents: "none", position: "relative", width: "76px", height: "76px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(10,2,4,0.35)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#4A111D" aria-hidden="true">
                    <path d="M8 5l11 7-11 7z" />
                  </svg>
                </div>
                <span style={{ zIndex: 1, pointerEvents: "none", background: "rgba(74,17,29,0.9)", padding: "6px 12px", borderRadius: "999px", position: "absolute", left: "20px", bottom: "16px", textAlign: "left", color: "#FBF6F4", fontSize: "16px", fontWeight: "600" }}>
                  Mira el libro por dentro
                </span>
              </VideoConPortada>
            </div>
            <div style={{ marginTop: "22px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "28px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "20px 28px 20px 20px", boxShadow: "0 16px 40px rgba(74,17,29,0.08)" }}>
              {" "}
              <img src={medio("cc81f43fa1b9240c8982e8977f470bd7")} alt="Portada del libro digital Cómo obtener tu visa de estudiante en 30 días" style={{ width: "84px", height: "118px", objectFit: "cover", borderRadius: "3px 8px 8px 3px", boxShadow: "0 10px 24px rgba(42,20,24,0.25)", display: "block" }} />
              {" "}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "4px", textAlign: "left" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "20px", fontWeight: "500", color: "#2A1418" }}>
                  Libro digital + Plan de 30 días
                </span>
                <span style={{ fontSize: "14px", color: "#5A4448" }}>
                  Pago seguro · Descarga inmediata
                </span>
              </div>
              {" "}
              <BotonLibro style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "17px", padding: "17px 28px", borderRadius: "999px" }}>
                Quiero mi libro · $9.99
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FBF6F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </BotonLibro>
              {" "}
            </div>
          </div>
        </section>
        <section style={{ padding: "112px 24px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase" }}>
                Si lo has intentado solo
              </p>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px" }}>
                {"Buscar en internet "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  te confunde más.
                </em>
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "24px", lineHeight: "1.2" }}>
                  No sabes por dónde empezar
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A4448" }}>
                  Videos y foros que se contradicen, y nadie te dice en qué orden va cada trámite.
                </p>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "24px", lineHeight: "1.2" }}>
                  Te da miedo que te nieguen la visa
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A4448" }}>
                  Un formulario mal llenado o una respuesta poco clara en tu entrevista pueden costarte la aprobación.
                </p>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F8CCD7" }}></span>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "24px", lineHeight: "1.2" }}>
                  No sabes qué páginas son oficiales
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A4448" }}>
                  Hay páginas que parecen oficiales y no lo son. Un error ahí te cuesta tiempo y dinero.
                </p>
              </div>
            </div>
            <p style={{ fontSize: "20px", lineHeight: "1.55", maxWidth: "760px" }}>
              {"Por eso escribimos este libro: "}
              <strong style={{ fontWeight: "600" }}>
                todo lo que explicamos a nuestros estudiantes, en orden y en un solo lugar.
              </strong>
            </p>
          </div>
        </section>
        <section style={{ background: "#FFFFFF", padding: "112px 24px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "48px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase" }}>
                Qué incluye
              </p>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px" }}>
                {"Lo que encuentras "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  dentro del libro
                </em>
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "0 48px" }}>
              <div style={{ display: "flex", gap: "22px", alignItems: "flex-start", padding: "26px 0", borderTop: "1px solid #EBD9D6" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#99182A", lineHeight: "1" }}>
                  01
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", lineHeight: "1.25" }}>
                    Tu mapa de la visa F-1
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                    Entiende todo el proceso de un vistazo: los 5 pasos, en orden, en una sola página.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "22px", alignItems: "flex-start", padding: "26px 0", borderTop: "1px solid #EBD9D6" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#99182A", lineHeight: "1" }}>
                  02
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", lineHeight: "1.25" }}>
                    Tu escuela y tu I-20
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                    Elige tu escuela, aplica sin errores y prepara tu estado de cuenta con tus patrocinadores.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "22px", alignItems: "flex-start", padding: "26px 0", borderTop: "1px solid #EBD9D6" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#99182A", lineHeight: "1" }}>
                  03
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", lineHeight: "1.25" }}>
                    Tu tarifa SEVIS
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                    Paga tu SEVIS sin errores, con cada pantalla explicada.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "22px", alignItems: "flex-start", padding: "26px 0", borderTop: "1px solid #EBD9D6" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#99182A", lineHeight: "1" }}>
                  04
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", lineHeight: "1.25" }}>
                    Formulario DS-160
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                    Llena tu DS-160 sin miedo a equivocarte.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "22px", alignItems: "flex-start", padding: "26px 0", borderTop: "1px solid #EBD9D6" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#99182A", lineHeight: "1" }}>
                  05
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", lineHeight: "1.25" }}>
                    Tu entrevista en el consulado
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                    Arma tus carpetas y entiende qué busca el cónsul en 12 preguntas.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "22px", alignItems: "flex-start", padding: "26px 0", borderTop: "1px solid #EBD9D6" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#99182A", lineHeight: "1" }}>
                  06
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", lineHeight: "1.25" }}>
                    Si te niegan la visa
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                    Sabe qué hacer y prepárate mejor para tu siguiente intento.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "22px", alignItems: "flex-start", padding: "26px 0", borderTop: "1px solid #EBD9D6" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#99182A", lineHeight: "1" }}>
                  07
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", lineHeight: "1.25" }}>
                    ¡Aprobaste! Prepara tu viaje
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                    Prepara tu viaje y tus primeros días: qué revisar, qué llevar y qué esperar al llegar.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "22px", alignItems: "flex-start", padding: "26px 0", borderTop: "1px solid #EBD9D6" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#99182A", lineHeight: "1" }}>
                  08
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px", lineHeight: "1.25" }}>
                    Tu siguiente paso
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                    Descubre cómo seguir tu proceso con Udreamms.
                  </p>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center", background: "#F6E6E3", borderRadius: "24px", padding: "40px 48px" }}>
              {" "}
              <img src={medio("801589224a1c56ba00d4091f6833eb43")} alt="Plan de 30 días imprimible Udreamms" style={{ width: "170px", height: "239px", objectFit: "cover", borderRadius: "6px", boxShadow: "0 18px 40px rgba(74,17,29,.25)", flexShrink: "0" }} />
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", flex: "1", minWidth: "300px" }}>
                <p style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "8px", background: "#4A111D", color: "#F8CCD7", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", padding: "8px 16px", borderRadius: "999px" }}>
                  Regalo
                </p>
                <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "30px", lineHeight: "1.2", color: "#2A1418" }}>
                  Plan de 30 días imprimible
                </h3>
                <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#5A4448", maxWidth: "640px" }}>
                  Qué hacer cada semana, una lista para marcar cada trámite y los errores que debes evitar. Con un glosario para entenderlo todo. Imprímelo y tenlo a mano.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "112px 24px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "stretch" }}>
            <div style={{ flex: "1 1 460px", display: "flex", flexDirection: "column", gap: "24px" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase" }}>
                Para quién es
              </p>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px" }}>
                {"Este libro es "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  para ti si…
                </em>
              </h2>
              <ul style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "8px" }}>
                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Quieres estudiar inglés en Estados Unidos con una visa F-1.
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Prefieres hacer el trámite por tu cuenta y a tu ritmo.
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Quieres entender el proceso antes de pagar una asesoría.
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Ya empezaste y quieres revisar que no te falte nada.
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                  <span>
                    Quieres llegar a tu entrevista sabiendo qué busca el cónsul.
                  </span>
                </li>
              </ul>
            </div>
            <div style={{ flex: "1 1 420px", background: "#F6E6E3", borderRadius: "26px", padding: "40px", display: "flex", flexDirection: "column", gap: "16px", justifyContent: "center" }}>
              <h3 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "28px", lineHeight: "1.2" }}>
                {"¿Prefieres que lo hagamos "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  contigo?
                </em>
              </h3>
              <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#5A4448" }}>
                Con el plan Esencial, el equipo Udreamms hace el trámite por ti y te prepara con simulaciones de entrevista.
              </p>
              {" "}
              <a href={"/#evaluacion"} style={{ alignSelf: "flex-start", fontWeight: "600", fontSize: "16px", color: "#4A111D" }}>
                Agenda tu asesoría gratis →
              </a>
              {" "}
            </div>
          </div>
        </section>
        <section style={{ background: "#4A111D", padding: "96px 24px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: "16px", maxWidth: "540px" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#F8CCD7" }}>
                Quién lo escribe
              </p>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px", color: "#FBF6F4" }}>
                {"Escrito por quienes hacen este trámite "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
                  todos los días.
                </em>
              </h2>
              <p style={{ fontSize: "18px", lineHeight: "1.6", color: "#F6E6E3" }}>
                Somos agentes oficiales de escuelas de inglés en Estados Unidos. Acompañamos a más de 100 estudiantes aprobados, y aquí te contamos lo que funciona, lo que retrasa una visa y lo que el cónsul quiere ver.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginTop: "8px" }}>
                <div style={{ border: "1px solid #6A1E2D", borderRadius: "18px", padding: "20px 16px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "38px", fontWeight: "500", color: "#F8CCD7", lineHeight: "1" }}>
                    +100
                  </span>
                  <span style={{ fontSize: "13px", lineHeight: "1.4", color: "#F6E6E3" }}>
                    estudiantes aprobados
                  </span>
                </div>
                <div style={{ border: "1px solid #6A1E2D", borderRadius: "18px", padding: "20px 16px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "38px", fontWeight: "500", color: "#F8CCD7", lineHeight: "1" }}>
                    3
                  </span>
                  <span style={{ fontSize: "13px", lineHeight: "1.4", color: "#F6E6E3" }}>
                    años acompañando
                  </span>
                </div>
                <div style={{ border: "1px solid #6A1E2D", borderRadius: "18px", padding: "20px 16px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "38px", fontWeight: "500", color: "#F8CCD7", lineHeight: "1" }}>
                    +8
                  </span>
                  <span style={{ fontSize: "13px", lineHeight: "1.4", color: "#F6E6E3" }}>
                    estados de EE. UU.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="comprar" style={{ padding: "112px 24px" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "30px", padding: "48px", display: "flex", flexDirection: "column", gap: "26px", boxShadow: "0 30px 60px rgba(74,17,29,0.08)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "36px", lineHeight: "1.1" }}>
                {"Libro digital "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  Visa F-1
                </em>
              </h2>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "44px", fontWeight: "500", color: "#4A111D" }}>
                $9.99
              </span>
              {" "}
            </div>
            <ul style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Todo el proceso de la visa F-1, paso a paso
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Los enlaces oficiales de cada trámite
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Tus carpetas y las 12 preguntas del cónsul
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Qué hacer si te niegan la visa y cómo preparar tu viaje si apruebas
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Acceso en tu portal Udreamms
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2A1418" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  <strong>
                    De regalo:
                  </strong>
                  {" Plan de 30 días imprimible: qué hacer cada semana, una lista para marcar cada trámite y los errores que debes evitar"}
                </span>
              </li>
            </ul>
            <CasillaSimulaciones style={{ border: "1.5px dashed #99182A", borderRadius: "18px", padding: "20px 22px", display: "flex", gap: "14px", alignItems: "flex-start", background: "#FBF6F4" }} tam={22} radio={6}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontWeight: "600", fontSize: "16px" }}>
                  Agrega al pagar: 3 simulaciones de entrevista en vivo, 1 a 1 · $7
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Practica tu entrevista en vivo, 1 a 1 con un agente oficial de Udreamms, por videollamada, y llega a tu cita con seguridad.
                </span>
              </div>
            </CasillaSimulaciones>
            {" "}
            <BotonLibro style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", height: "60px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "17px" }}>
              Quiero mi libro · $9.99
            </BotonLibro>
            {" "}
            <span style={{ alignSelf: "center", fontSize: "14px", color: "#5A4448" }}>
              Pago seguro con tarjeta · Descarga inmediata
            </span>
            {" "}
          </div>
        </section>
        <section style={{ background: "#FFFFFF", padding: "112px 24px" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
            <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px" }}>
              {"Preguntas "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                frecuentes
              </em>
            </h2>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "24px 0" }}>
                <summary style={{ cursor: "pointer", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "21px", fontWeight: "500" }}>
                  ¿Cómo recibo el libro?
                </summary>
                <p style={{ marginTop: "12px", fontSize: "17px", lineHeight: "1.6", color: "#5A4448" }}>
                  Pagas con tarjeta en una página segura y lo descargas al instante. Después creas tu cuenta en el portal Udreamms para tenerlo siempre a mano.
                </p>
              </details>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "24px 0" }}>
                <summary style={{ cursor: "pointer", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "21px", fontWeight: "500" }}>
                  ¿El libro me garantiza la visa?
                </summary>
                <p style={{ marginTop: "12px", fontSize: "17px", lineHeight: "1.6", color: "#5A4448" }}>
                  No. La decisión final siempre es del cónsul. El libro te ayuda a llegar a tu entrevista con todo en orden y sabiendo qué esperar.
                </p>
              </details>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "24px 0" }}>
                <summary style={{ cursor: "pointer", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "21px", fontWeight: "500" }}>
                  ¿Sirve para cualquier país de Latinoamérica?
                </summary>
                <p style={{ marginTop: "12px", fontSize: "17px", lineHeight: "1.6", color: "#5A4448" }}>
                  Sí. El proceso de la visa F-1 es el mismo. Lo que cambia es la embajada donde agendas tu cita, y el libro te dice dónde buscarla.
                </p>
              </details>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "24px 0" }}>
                <summary style={{ cursor: "pointer", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "21px", fontWeight: "500" }}>
                  ¿Y si todavía no tengo el estado de cuenta?
                </summary>
                <p style={{ marginTop: "12px", fontSize: "17px", lineHeight: "1.6", color: "#5A4448" }}>
                  Puedes empezar con clases de inglés online con una de nuestras escuelas aliadas mientras lo preparas. La primera clase es gratis. Así avanzas y llegas a Estados Unidos con ventaja.
                </p>
              </details>
              <details style={{ borderTop: "1px solid #EBD9D6", padding: "24px 0" }}>
                <summary style={{ cursor: "pointer", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "21px", fontWeight: "500" }}>
                  ¿Y si después quiero que me ayuden?
                </summary>
                <p style={{ marginTop: "12px", fontSize: "17px", lineHeight: "1.6", color: "#5A4448" }}>
                  Puedes agendar una asesoría gratis de 25 minutos. Revisamos tu perfil y te decimos con honestidad si estás listo para aplicar.
                </p>
              </details>
            </div>
          </div>
        </section>
        <section style={{ background: "#4A111D", padding: "104px 24px" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "32px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "680px" }}>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "52px", lineHeight: "1.08", letterSpacing: "-1px", color: "#FBF6F4" }}>
                {"Tu visa de estudiante empieza "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
                  hoy.
                </em>
              </h2>
              <p style={{ fontSize: "18px", lineHeight: "1.55", color: "#F6E6E3" }}>
                Por $9.99 tienes el paso a paso, los enlaces oficiales y tu plan de 30 días imprimible de regalo. Descárgalo y avanza a tu ritmo.
              </p>
            </div>
            {" "}
            <BotonLibro style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#F8CCD7", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "16px", padding: "17px 28px", borderRadius: "999px" }}>
              Quiero mi libro · $9.99
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A111D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </BotonLibro>
            {" "}
          </div>
        </section>
        <footer style={{ padding: "48px 24px 56px", background: "#4A111D", color: "#F6E6E3", borderTop: "1px solid #6A1E2D" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "24px", fontSize: "15px" }}>
            {" "}
            <a href={"/"} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "14px" }} aria-label="Udreamms, ir al inicio">
              <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "44px", height: "44px", flex: "none" }}>
                <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
                <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
              </svg>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "20px", letterSpacing: "0.28em", lineHeight: "1", color: "#FBF6F4" }}>
                UDREAMMS
              </span>
            </a>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "28px" }}>
              <a href={"/privacidad"} style={{ color: "#F6E6E3" }}>
                Política de privacidad
              </a>
              <a href={"/terminos"} style={{ color: "#F6E6E3" }}>
                Términos y reembolsos
              </a>
              <a href={"/"} style={{ color: "#F6E6E3" }}>
                Inicio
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
        <div className="sticky-cta" style={{ position: "sticky", bottom: "0", padding: "12px 16px", background: "#FFFFFF", borderTop: "1px solid #EBD9D6", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "600" }}>
            Libro digital · $9.99
          </span>
          {" "}
          <a href={"#comprar"} style={{ background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "15px", padding: "12px 18px", borderRadius: "999px" }}>
            Comprar
          </a>
          {" "}
        </div>
      </div>
    </div>
  );
}
