"use client";

import DescargaTrasPago from "@/ui2027/DescargaTrasPago";
import RedesSociales from "@/ui2027/RedesSociales";
import { ENLACES, enlace } from "@/config/enlaces";
import { medio } from "@/config/medios";
import "./GraciasLibroCelular.css";

/** Mientras el correo al comprador no esté activo (NEXT_PUBLIC_CORREO_LIBRO=1), la página no dice que ya se envió. */
const CORREO_LIBRO = process.env.NEXT_PUBLIC_CORREO_LIBRO === "1";

export default function GraciasLibroCelular() {
  return (
    <div className="dc-GraciasLibroCelular">
      <div style={{ width: "100%", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px" }}>
        <header style={{ padding: "14px 20px", background: "#4A111D" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
            {" "}
            <a href={"/"} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "12px", color: "#FBF6F4" }} aria-label="Udreamms, ir al inicio">
              <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "30px", height: "30px", flex: "none" }}>
                <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
                <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
              </svg>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "14px", letterSpacing: "0.28em", lineHeight: "1" }}>
                UDREAMMS
              </span>
            </a>
            {" "}
          </div>
        </header>
        <section style={{ background: "#4A111D", padding: "36px 20px 44px" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start", textAlign: "left" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#4A111D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5 9-10" />
              </svg>
            </div>
            <h1 style={{ margin: "0", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "36px", lineHeight: "1.05", letterSpacing: "-1px", color: "#FFFFFF" }}>
              {"¡Gracias por tu compra! "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
                Tu libro ya es tuyo.
              </em>
            </h1>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#F6E6E3" }}>
              {CORREO_LIBRO ? "Te enviamos tu libro y tu plan de 30 días imprimible a tu correo. También puedes descargarlos aquí ahora mismo." : "Puedes descargar tu libro y tu plan de 30 días imprimible aquí ahora mismo."}
            </p>
          </div>
        </section>
        <section style={{ padding: "40px 16px 8px" }}>
          <div style={{ maxWidth: "1040px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#99182A" }}>
              Paso 1 · Descarga
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "22px 18px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start", flex: "1 1 0", boxShadow: "0 18px 44px rgba(74,17,29,0.06)" }}>
                {" "}
                <img src={medio("cc81f43fa1b9240c8982e8977f470bd7")} alt="Portada del libro digital" style={{ width: "120px", height: "169px", objectFit: "cover", borderRadius: "5px 10px 10px 5px", boxShadow: "0 14px 30px rgba(74,17,29,.25)", flex: "none", alignSelf: "center" }} />
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {" "}
                  <span style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#99182A" }}>
                    Tu libro
                  </span>
                  {" "}
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "21px", lineHeight: "1.2" }}>
                    Cómo obtener tu visa de estudiante en 30 días
                  </span>
                  {" "}
                  <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                    El proceso de la visa F-1 paso a paso, con los enlaces oficiales de cada trámite.
                  </span>
                  {" "}
                  <DescargaTrasPago style={{ alignSelf: "stretch", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", height: "50px", padding: "0 22px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "15px", marginTop: "4px" }}>
                    Descargar mi libro
                  </DescargaTrasPago>
                  {" "}
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "22px 18px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start", flex: "1 1 0", boxShadow: "0 18px 44px rgba(74,17,29,0.06)" }}>
                {" "}
                <img src={medio("801589224a1c56ba00d4091f6833eb43")} alt="Portada del plan de 30 días imprimible" style={{ width: "120px", height: "169px", objectFit: "cover", borderRadius: "5px 10px 10px 5px", boxShadow: "0 14px 30px rgba(74,17,29,.25)", flex: "none", alignSelf: "center" }} />
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {" "}
                  <span style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#99182A" }}>
                    Tu regalo
                  </span>
                  {" "}
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "21px", lineHeight: "1.2" }}>
                    Plan de 30 días imprimible
                  </span>
                  {" "}
                  <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
                    Qué hacer cada semana, una lista para marcar cada trámite y los errores que debes evitar.
                  </span>
                  {" "}
                  <a href={enlace(ENLACES.descargaLibro, "#descarga")} style={{ alignSelf: "stretch", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", height: "50px", padding: "0 22px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "15px", marginTop: "4px" }}>
                    Descargar mi plan de 30 días
                  </a>
                  {" "}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "24px 20px 8px" }}>
          <div style={{ maxWidth: "1040px", margin: "0 auto", display: "flex", flexDirection: "column" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#99182A", marginBottom: "8px" }}>
              Lo que sigue
            </p>
            <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "22px 0", borderTop: "1px solid #EBD9D6" }}>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px", fontWeight: "500", color: "#99182A", lineHeight: "1", minWidth: "34px" }}>
                02
              </span>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1" }}>
                {" "}
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "21px", lineHeight: "1.2" }}>
                  Crea tu cuenta en el portal Udreamms
                </span>
                {" "}
                <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                  Ahí tienes tu libro siempre a mano y sigues tu proceso etapa por etapa. Siempre sabrás qué sigue.
                </span>
                <a href={"/crear-cuenta"} style={{ alignSelf: "stretch", display: "flex", alignItems: "center", justifyContent: "center", height: "52px", padding: "0 26px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", textDecoration: "none", fontWeight: "600", fontSize: "16px", marginTop: "6px" }}>
                  Crear mi cuenta
                </a>
                {" "}
              </div>
            </div>
            <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "22px 0", borderTop: "1px solid #EBD9D6" }}>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px", fontWeight: "500", color: "#99182A", lineHeight: "1", minWidth: "34px" }}>
                03
              </span>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1" }}>
                {" "}
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "21px", lineHeight: "1.2" }}>
                  ¿Agregaste las 3 simulaciones 1 a 1?
                </span>
                {" "}
                <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                  Te escribimos por WhatsApp para coordinar tus 3 simulaciones de entrevista en vivo, 1 a 1 con un agente oficial. Te recomendamos hacerlas cuando ya tengas la fecha de tu entrevista: así llegas con todo fresco.
                </span>
                {" "}
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "24px 12px 48px" }}>
          <div style={{ maxWidth: "1040px", margin: "0 auto", background: "#F6E6E3", borderRadius: "24px", padding: "26px 20px", display: "flex", flexDirection: "column", gap: "14px", alignItems: "stretch", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "620px" }}>
              {" "}
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "24px", lineHeight: "1.15" }}>
                {"¿Prefieres que lo hagamos "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#99182A" }}>
                  contigo?
                </em>
              </span>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Agenda tu asesoría gratis de 25 minutos. Revisamos tu perfil y te decimos con honestidad si estás listo para aplicar.
              </span>
              {" "}
            </div>
            {" "}
            <a href={"/#evaluacion"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "52px", padding: "0 26px", borderRadius: "999px", border: "1.5px solid #4A111D", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "16px", whiteSpace: "nowrap", flex: "none" }}>
              Agenda tu asesoría gratis
            </a>
            {" "}
          </div>
        </section>
        <footer style={{ padding: "32px 20px 40px", background: "#4A111D", color: "#F6E6E3" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "18px", fontSize: "14px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "18px" }}>
              {" "}
              <span style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}>
                <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "32px", height: "32px", flex: "none" }}>
                  <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
                  <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
                </svg>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "16px", letterSpacing: "0.28em", color: "#FBF6F4" }}>
                  UDREAMMS
                </span>
              </span>
              {" "}
              <span style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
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
              {" "}
            </div>
            <p style={{ margin: "0", paddingTop: "16px", borderTop: "1px solid #6A1E2D", fontSize: "13px", lineHeight: "1.6", color: "#D9B8BE" }}>
              Udreamms es una agencia privada de asesoría educativa. No es una entidad del gobierno de Estados Unidos ni de ningún consulado. La decisión final sobre tu visa siempre es del cónsul.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
