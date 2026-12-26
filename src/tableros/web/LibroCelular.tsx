"use client";

import VideoConPortada from "@/ui2027/VideoConPortada";
import { VIDEO_LIBRO, urlVideoPublico } from "@/config/medios";
import RedesSociales from "@/ui2027/RedesSociales";
import { BotonLibro, CasillaSimulaciones } from "@/ui2027/CompraLibro";
import { medio } from "@/config/medios";
import "./LibroCelular.css";

export default function LibroCelular() {
  return (
    <div className="dc-LibroCelular">
      <div style={{ width: "100%", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px" }}>
        <header style={{ background: "#4A111D", padding: "14px 20px", borderBottom: "1px solid #6A1E2D", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {" "}
          <a href={"/"} style={{ display: "inline-flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "32px", height: "32px", flex: "none" }}>
              <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
              <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
            </svg>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "15px", letterSpacing: "0.28em", color: "#FBF6F4" }}>
              UDREAMMS
            </span>
          </a>
          {" "}
          <span style={{ fontSize: "12px", fontWeight: "600", color: "#4A111D", background: "#F8CCD7", padding: "6px 12px", borderRadius: "999px" }}>
            Libro digital
          </span>
          {" "}
        </header>
        <section id="inicio" style={{ background: "#FBF6F4", padding: "36px 20px 44px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#99182A", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#99182A" }}></span>
            Libro digital
          </p>
          <h1 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "38px", lineHeight: "1.05", letterSpacing: "-1px", color: "#2A1418", margin: "0" }}>
            {"Saca tu visa de estudiante "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              por tu cuenta.
            </em>
          </h1>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.5", color: "#5A4448" }}>
            El proceso de la visa F-1 paso a paso, con los enlaces oficiales de cada trámite y un plan de 30 días imprimible de regalo. Para que avances a tu ritmo, sin perderte.
          </p>
          <VideoConPortada src={urlVideoPublico(VIDEO_LIBRO.video)} portada={VIDEO_LIBRO.portada} titulo="Mira el libro por dentro" style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", borderRadius: "18px", overflow: "hidden", background: "linear-gradient(135deg, #4A111D 0%, #6A1E2D 100%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 24px 60px rgba(74,17,29,0.18)" }}>
            <div data-picture-slot style={{ position: "absolute", inset: "0" }}></div>
            <span style={{ zIndex: 1, pointerEvents: "none", position: "absolute", top: "16px", left: "16px", display: "inline-flex", alignItems: "center", gap: "6px", background: "#FFFFFF", color: "#2A1418", fontSize: "12px", fontWeight: "600", padding: "6px 10px", borderRadius: "999px" }}>
              <span style={{ zIndex: 1, pointerEvents: "none", width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7" }}></span>
              Video de Uli
            </span>
            <div style={{ zIndex: 1, pointerEvents: "none", position: "relative", width: "56px", height: "56px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(10,2,4,0.35)" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#4A111D" aria-hidden="true">
                <path d="M8 5l11 7-11 7z" />
              </svg>
            </div>
            <span style={{ zIndex: 1, pointerEvents: "none", background: "rgba(74,17,29,0.9)", padding: "6px 12px", borderRadius: "999px", position: "absolute", left: "20px", bottom: "16px", textAlign: "left", color: "#FBF6F4", fontSize: "13px", fontWeight: "600" }}>
              Mira el libro por dentro
            </span>
          </VideoConPortada>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "14px", marginTop: "4px" }}>
            <img src={medio("cc81f43fa1b9240c8982e8977f470bd7")} alt="Portada del libro digital Cómo obtener tu visa de estudiante en 30 días" style={{ width: "56px", height: "79px", objectFit: "cover", borderRadius: "2px 6px 6px 2px", boxShadow: "0 8px 18px rgba(42,20,24,0.25)", display: "block", flex: "none" }} />
            <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
              <b style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "17px", color: "#2A1418" }}>
                Libro digital + Plan de 30 días
              </b>
              <span style={{ fontSize: "13px", color: "#5A4448" }}>
                Pago seguro · Descarga inmediata
              </span>
            </span>
          </div>
          {" "}
          <BotonLibro style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
            Quiero mi libro · $9.99
          </BotonLibro>
          {" "}
        </section>
        <section style={{ padding: "48px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#99182A" }}>
            Si lo has intentado solo
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"Buscar en internet "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              te confunde más.
            </em>
          </h2>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F8CCD7" }}></span>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "21px", lineHeight: "1.2" }}>
              No sabes por dónde empezar
            </span>
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
              Videos y foros que se contradicen, y nadie te dice en qué orden va cada trámite.
            </span>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F8CCD7" }}></span>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "21px", lineHeight: "1.2" }}>
              Te da miedo que te nieguen la visa
            </span>
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
              Un formulario mal llenado o una respuesta poco clara en tu entrevista pueden costarte la aprobación.
            </span>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F8CCD7" }}></span>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "21px", lineHeight: "1.2" }}>
              No sabes qué páginas son oficiales
            </span>
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
              Hay páginas que parecen oficiales y no lo son. Un error ahí te cuesta tiempo y dinero.
            </span>
          </div>
          <p style={{ margin: "6px 0 0", fontSize: "16px", lineHeight: "1.55" }}>
            {"Por eso escribimos este libro: "}
            <strong>
              todo lo que explicamos a nuestros estudiantes, en orden y en un solo lugar.
            </strong>
          </p>
        </section>
        <section style={{ background: "#FFFFFF", padding: "48px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#99182A" }}>
            Qué incluye
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"Lo que encuentras "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              dentro del libro
            </em>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", marginTop: "6px" }}>
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "24px", fontWeight: "500", color: "#99182A", lineHeight: "1", minWidth: "30px" }}>
                01
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "19px", lineHeight: "1.25" }}>
                  Tu mapa de la visa F-1
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Entiende todo el proceso de un vistazo: los 5 pasos, en orden, en una sola página.
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "24px", fontWeight: "500", color: "#99182A", lineHeight: "1", minWidth: "30px" }}>
                02
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "19px", lineHeight: "1.25" }}>
                  Tu escuela y tu I-20
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Elige tu escuela, aplica sin errores y prepara tu estado de cuenta con tus patrocinadores.
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "24px", fontWeight: "500", color: "#99182A", lineHeight: "1", minWidth: "30px" }}>
                03
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "19px", lineHeight: "1.25" }}>
                  Tu tarifa SEVIS
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Paga tu SEVIS sin errores, con cada pantalla explicada.
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "24px", fontWeight: "500", color: "#99182A", lineHeight: "1", minWidth: "30px" }}>
                04
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "19px", lineHeight: "1.25" }}>
                  Formulario DS-160
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Llena tu DS-160 sin miedo a equivocarte.
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "24px", fontWeight: "500", color: "#99182A", lineHeight: "1", minWidth: "30px" }}>
                05
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "19px", lineHeight: "1.25" }}>
                  Tu entrevista en el consulado
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Arma tus carpetas y entiende qué busca el cónsul en 12 preguntas.
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "24px", fontWeight: "500", color: "#99182A", lineHeight: "1", minWidth: "30px" }}>
                06
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "19px", lineHeight: "1.25" }}>
                  Si te niegan la visa
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Sabe qué hacer y prepárate mejor para tu siguiente intento.
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "24px", fontWeight: "500", color: "#99182A", lineHeight: "1", minWidth: "30px" }}>
                07
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "19px", lineHeight: "1.25" }}>
                  ¡Aprobaste! Prepara tu viaje
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Prepara tu viaje y tus primeros días: qué revisar, qué llevar y qué esperar al llegar.
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0", borderTop: "1px solid #EBD9D6" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "24px", fontWeight: "500", color: "#99182A", lineHeight: "1", minWidth: "30px" }}>
                08
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "19px", lineHeight: "1.25" }}>
                  Tu siguiente paso
                </span>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  Descubre cómo seguir tu proceso con Udreamms.
                </span>
              </div>
            </div>
          </div>
          <div style={{ background: "#F6E6E3", borderRadius: "20px", padding: "24px 20px", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
            {" "}
            <img src={medio("801589224a1c56ba00d4091f6833eb43")} alt="Plan de 30 días imprimible Udreamms" style={{ width: "130px", height: "183px", objectFit: "cover", borderRadius: "6px", boxShadow: "0 14px 32px rgba(74,17,29,.25)", alignSelf: "center", marginBottom: "6px" }} />
            {" "}
            <span style={{ background: "#4A111D", color: "#F8CCD7", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", padding: "7px 14px", borderRadius: "999px" }}>
              Regalo
            </span>
            {" "}
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "24px", lineHeight: "1.2" }}>
              Plan de 30 días imprimible
            </span>
            {" "}
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
              Qué hacer cada semana, una lista para marcar cada trámite y los errores que debes evitar. Con un glosario para entenderlo todo. Imprímelo y tenlo a mano.
            </span>
            {" "}
          </div>
        </section>
        <section style={{ padding: "48px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#99182A" }}>
            Para quién es
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"Este libro es "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              para ti si…
            </em>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "4px" }}>
            {" "}
            <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "16px", lineHeight: "1.5" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
              <span>
                Quieres estudiar inglés en Estados Unidos con una visa F-1.
              </span>
            </span>
            <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "16px", lineHeight: "1.5" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
              <span>
                Prefieres hacer el trámite por tu cuenta y a tu ritmo.
              </span>
            </span>
            <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "16px", lineHeight: "1.5" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
              <span>
                Quieres entender el proceso antes de pagar una asesoría.
              </span>
            </span>
            <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "16px", lineHeight: "1.5" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
              <span>
                Ya empezaste y quieres revisar que no te falte nada.
              </span>
            </span>
            <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "16px", lineHeight: "1.5" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
              <span>
                Quieres llegar a tu entrevista sabiendo qué busca el cónsul.
              </span>
            </span>
            {" "}
          </div>
          <div style={{ background: "#F6E6E3", borderRadius: "20px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
            {" "}
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px" }}>
              {"¿Prefieres que lo hagamos "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                contigo?
              </em>
            </span>
            {" "}
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
              Con el plan Esencial, el equipo Udreamms hace el trámite por ti y te prepara con simulaciones de entrevista.
            </span>
            {" "}
            <a href={"/#evaluacion"} style={{ fontWeight: "600", fontSize: "15px", color: "#4A111D" }}>
              Agenda tu asesoría gratis →
            </a>
            {" "}
          </div>
        </section>
        <section style={{ background: "#4A111D", padding: "48px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#F8CCD7" }}>
            Quién lo escribe
          </p>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0", color: "#FBF6F4" }}>
            {"Escrito por quienes hacen este trámite "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
              todos los días.
            </em>
          </h2>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#F6E6E3" }}>
            Somos agentes oficiales de escuelas de inglés en Estados Unidos. Acompañamos a más de 100 estudiantes aprobados, y aquí te contamos lo que funciona, lo que retrasa una visa y lo que el cónsul quiere ver.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px" }}>
            <div style={{ border: "1px solid #6A1E2D", borderRadius: "14px", padding: "14px 10px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#FBF6F4", lineHeight: "1" }}>
                +100
              </span>
              <span style={{ fontSize: "12px", color: "#F6E6E3", lineHeight: "1.3" }}>
                estudiantes aprobados
              </span>
            </div>
            <div style={{ border: "1px solid #6A1E2D", borderRadius: "14px", padding: "14px 10px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#FBF6F4", lineHeight: "1" }}>
                3
              </span>
              <span style={{ fontSize: "12px", color: "#F6E6E3", lineHeight: "1.3" }}>
                años acompañando
              </span>
            </div>
            <div style={{ border: "1px solid #6A1E2D", borderRadius: "14px", padding: "14px 10px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px", fontWeight: "500", color: "#FBF6F4", lineHeight: "1" }}>
                +8
              </span>
              <span style={{ fontSize: "12px", color: "#F6E6E3", lineHeight: "1.3" }}>
                estados de EE. UU.
              </span>
            </div>
          </div>
        </section>
        <section id="comprar" style={{ padding: "48px 16px", scrollMarginTop: "20px" }}>
          <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "26px 20px", display: "flex", flexDirection: "column", gap: "16px", boxShadow: "0 20px 50px rgba(74,17,29,0.08)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "10px" }}>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "26px", lineHeight: "1.1" }}>
                {"Libro digital "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  Visa F-1
                </em>
              </span>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "30px", color: "#4A111D" }}>
                $9.99
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "15px", lineHeight: "1.5" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Todo el proceso de la visa F-1, paso a paso
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "15px", lineHeight: "1.5" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Los enlaces oficiales de cada trámite
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "15px", lineHeight: "1.5" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Tus carpetas y las 12 preguntas del cónsul
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "15px", lineHeight: "1.5" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Qué hacer si te niegan la visa y cómo preparar tu viaje si apruebas
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "15px", lineHeight: "1.5" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  Acceso en tu portal Udreamms
                </span>
              </span>
              <span style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "#2A1418", fontSize: "15px", lineHeight: "1.5" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.55em" }}></span>
                <span>
                  <strong>
                    De regalo:
                  </strong>
                  {" Plan de 30 días imprimible: qué hacer cada semana, una lista para marcar cada trámite y los errores que debes evitar"}
                </span>
              </span>
            </div>
            <CasillaSimulaciones style={{ display: "flex", gap: "12px", alignItems: "flex-start", border: "1.5px dashed #99182A", background: "#FBF6F4", borderRadius: "14px", padding: "14px" }} tam={20} radio={5}>
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontWeight: "600", fontSize: "15px", lineHeight: "1.4" }}>
                  Agrega al pagar: 3 simulaciones de entrevista en vivo, 1 a 1 · $7
                </span>
                <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                  Practica tu entrevista en vivo, 1 a 1 con un agente oficial de Udreamms, por videollamada, y llega a tu cita con seguridad.
                </span>
              </span>
            </CasillaSimulaciones>
            {" "}
            <BotonLibro style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
              Quiero mi libro · $9.99
            </BotonLibro>
            {" "}
            <span style={{ alignSelf: "center", fontSize: "13px", color: "#5A4448" }}>
              Pago seguro con tarjeta · Descarga inmediata
            </span>
            {" "}
          </div>
        </section>
        <section style={{ background: "#FFFFFF", padding: "48px 20px", display: "flex", flexDirection: "column", gap: "6px" }}>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0" }}>
            {"Preguntas "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
              frecuentes
            </em>
          </h2>
          <div style={{ borderTop: "1px solid #EBD9D6", marginTop: "12px" }}>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿Cómo recibo el libro?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                Pagas con tarjeta en una página segura y lo descargas al instante. Después creas tu cuenta en el portal Udreamms para tenerlo siempre a mano.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿El libro me garantiza la visa?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                No. La decisión final siempre es del cónsul. El libro te ayuda a llegar a tu entrevista con todo en orden y sabiendo qué esperar.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿Sirve para cualquier país de Latinoamérica?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                Sí. El proceso de la visa F-1 es el mismo. Lo que cambia es la embajada donde agendas tu cita, y el libro te dice dónde buscarla.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿Y si todavía no tengo el estado de cuenta?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                Puedes empezar con clases de inglés online con una de nuestras escuelas aliadas mientras lo preparas. La primera clase es gratis. Así avanzas y llegas a Estados Unidos con ventaja.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "18px 0", fontWeight: "600", fontSize: "16px" }}>
                ¿Y si después quiero que me ayuden?
                <span className="faq-plus" style={{ fontSize: "20px", lineHeight: "1" }}>
                  +
                </span>
              </summary>
              <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                Puedes agendar una asesoría gratis de 25 minutos. Revisamos tu perfil y te decimos con honestidad si estás listo para aplicar.
              </p>
            </details>
          </div>
        </section>
        <section style={{ background: "#4A111D", padding: "48px 20px", display: "flex", flexDirection: "column", gap: "14px", borderBottom: "1px solid #6A1E2D" }}>
          <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0", color: "#FBF6F4" }}>
            {"Tu visa de estudiante empieza "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
              hoy.
            </em>
          </h2>
          <p style={{ margin: "0 0 6px", fontSize: "16px", lineHeight: "1.5", color: "#F6E6E3" }}>
            Por $9.99 tienes el paso a paso, los enlaces oficiales y tu plan de 30 días imprimible de regalo. Descárgalo y avanza a tu ritmo.
          </p>
          {" "}
          <BotonLibro style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "999px", background: "#F8CCD7", color: "#4A111D", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
            Quiero mi libro · $9.99
          </BotonLibro>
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
              Libro digital · $9.99
            </b>
            Descarga inmediata
          </span>
          {" "}
          <a href={"#comprar"} style={{ background: "#4A111D", color: "#FFFFFF", textDecoration: "none", fontWeight: "600", fontSize: "15px", padding: "12px 18px", borderRadius: "999px" }}>
            Comprar
          </a>
        </div>
      </div>
    </div>
  );
}
