"use client";

import RedesSociales from "@/ui2027/RedesSociales";
import "./Terminos.css";

export default function Terminos() {
  return (
    <div className="dc-Terminos">
      <div style={{ width: "100%", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px" }}>
        <header style={{ padding: "18px 24px", background: "#4A111D" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
            {" "}
            <a href={"/"} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "12px", color: "#FBF6F4" }} aria-label="Udreamms, ir al inicio">
              <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "36px", height: "36px", flex: "none" }}>
                <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
                <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
              </svg>
              <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "17px", letterSpacing: "0.28em", lineHeight: "1" }}>
                UDREAMMS
              </span>
            </a>
            {" "}
          </div>
        </header>
        <main style={{ padding: "64px 20px 96px" }}>
          <div className="lg" style={{ maxWidth: "760px", margin: "0 auto" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#99182A", marginBottom: "14px" }}>
              Legal
            </p>
            <h1 style={{ margin: "0 0 10px", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "48px", lineHeight: "1.08", letterSpacing: "-1px", color: "#2A1418" }}>
              Términos y reembolsos
            </h1>
            <p style={{ fontSize: "14px", color: "#5A4448", marginBottom: "28px" }}>
              Última actualización: 11 de enero de 2027
            </p>
            <p>
              Al usar la web de Udreamms, agendar una asesoría o comprar uno de nuestros productos, aceptas estos términos.
            </p>
            <h2>
              1. Nuestros servicios
            </h2>
            <p>
              Udreamms es una agencia privada de asesoría educativa. Te orientamos y acompañamos en tu proceso para estudiar en Estados Unidos con una visa F-1. Somos agentes oficiales de escuelas de inglés.
            </p>
            <p>
              <strong>
                No somos una entidad del gobierno de Estados Unidos ni de ningún consulado, y no somos abogados de inmigración.
              </strong>
              {" No damos asesoría legal."}
            </p>
            <h2>
              2. Sin garantía de visa
            </h2>
            <p>
              La decisión de aprobar o negar una visa siempre es del cónsul. Ningún servicio ni producto de Udreamms garantiza la aprobación de tu visa. Lo que sí hacemos es prepararte para tu mejor oportunidad.
            </p>
            <h2>
              3. Tu información
            </h2>
            <p>
              Te comprometes a darnos información verdadera y completa. Si la información que nos das no es correcta, no podemos hacernos responsables de los resultados de tu proceso.
            </p>
            <h2>
              4. Asesoría gratis
            </h2>
            <p>
              La asesoría de 25 minutos es gratis y está pensada para personas que cumplen los requisitos. Si no puedes asistir, avísanos con anticipación para darle el espacio a otro estudiante.
            </p>
            <h2>
              5. Libro digital y plan de 30 días
            </h2>
            <ul>
              <li>
                Precio: $9.99 USD, pago único. El plan de 30 días imprimible va de regalo.
              </li>
              <li>
                Recibes la descarga al instante y por correo. También lo tienes siempre en tu portal Udreamms, con sus videos: crea tu cuenta con el mismo correo de tu compra.
              </li>
              <li>
                Es para tu uso personal: no puedes revenderlo, copiarlo ni compartirlo.
              </li>
              <li>
                Los trámites, formularios y tarifas del gobierno pueden cambiar. Revisa siempre los enlaces oficiales que incluimos en el libro.
              </li>
            </ul>
            <h2>
              6. Hazlo tú
            </h2>
            <ul>
              <li>
                Precio: $47 USD, pago único ($37 USD si llegas con el código de un estudiante que te recomendó).
              </li>
              <li>
                Incluye el programa Proceso de visa en tu portal Udreamms: clases en video, paso a paso, para hacer tu trámite por tu cuenta. De regalo: el libro digital, con su plan de 30 días.
              </li>
              <li>
                Entras a tu portal creando tu cuenta con el mismo correo de tu compra.
              </li>
              <li>
                No incluye un agente que haga el trámite contigo. Para eso están los planes Esencial y Llegada.
              </li>
              <li>
                Es para tu uso personal: no puedes compartir tu acceso ni copiar los videos.
              </li>
            </ul>
            <h2>
              7. Simulaciones de entrevista 1 a 1
            </h2>
            <ul>
              <li>
                Precio: $7 USD por 3 simulaciones en vivo, 1 a 1 con un agente oficial, por videollamada. Es un extra opcional que agregas al comprar tu libro digital.
              </li>
              <li>
                {"Te escribimos por WhatsApp para coordinarlas. Úsalas dentro de los "}
                <strong>
                  60 días
                </strong>
                {" siguientes a tu compra."}
              </li>
              <li>
                Si no puedes asistir, avísanos con al menos 24 horas de anticipación para reagendar.
              </li>
            </ul>
            <h2>
              8. Política de reembolsos
            </h2>
            <ul>
              <li>
                <strong>
                  Libro digital:
                </strong>
                {" como es un producto digital de descarga inmediata, no tiene reembolso una vez entregado. Si tuviste un problema con la descarga o el archivo, escríbenos y lo resolvemos."}
              </li>
              <li>
                <strong>
                  Hazlo tú:
                </strong>
                {" como es un programa digital con acceso inmediato, no tiene reembolso una vez que tienes acceso. Si un problema técnico no te deja usarlo, escríbenos y lo resolvemos."}
              </li>
              <li>
                <strong>
                  Simulaciones:
                </strong>
                {" no tienen reembolso. Si no puedes asistir, avísanos con 24 horas de anticipación y la reagendamos."}
              </li>
              <li>
                <strong>
                  Planes con agente (Esencial y Llegada):
                </strong>
                {" las condiciones de pago y reembolso se acuerdan por escrito antes de empezar tu proceso."}
              </li>
            </ul>
            <p>
              {"Para pedir un reembolso, escríbenos a "}
              <strong>
                services@udreamms.com
              </strong>
              {" con tu nombre y el correo de tu compra."}
            </p>
            <h2>
              9. Contenido de la web
            </h2>
            <p>
              Los textos, videos, imágenes y materiales de Udreamms son de nuestra propiedad. No puedes usarlos sin nuestra autorización.
            </p>
            <h2>
              10. Cambios a estos términos
            </h2>
            <p>
              Si cambiamos estos términos, publicaremos la nueva versión en esta página con su fecha de actualización.
            </p>
            <h2>
              10. Contacto
            </h2>
            <p>
              {"Escríbenos a "}
              <strong>
                services@udreamms.com
              </strong>
              {" o por WhatsApp al +1 385 416 2224."}
            </p>
          </div>
        </main>
        <footer style={{ padding: "48px 24px 56px", background: "#4A111D", color: "#F6E6E3" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "18px", fontSize: "15px" }}>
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
