"use client";

import RedesSociales from "@/ui2027/RedesSociales";
import "./Privacidad.css";

export default function Privacidad() {
  return (
    <div className="dc-Privacidad">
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
              Política de privacidad
            </h1>
            <p style={{ fontSize: "14px", color: "#5A4448", marginBottom: "28px" }}>
              Última actualización: 11 de enero de 2027
            </p>
            <p>
              En Udreamms cuidamos tus datos. Aquí te explicamos qué información recopilamos, para qué la usamos y qué derechos tienes.
            </p>
            <h2>
              1. Quiénes somos
            </h2>
            <p>
              Udreamms es una agencia privada de asesoría educativa para estudiantes internacionales, con oficina en Salt Lake City, Utah, Estados Unidos. No somos una entidad del gobierno de Estados Unidos ni de ningún consulado.
            </p>
            <p>
              {"Si tienes preguntas sobre tus datos, escríbenos a "}
              <strong>
                services@udreamms.com
              </strong>
              {" o por WhatsApp al +1 385 416 2224."}
            </p>
            <h2>
              2. Qué datos recopilamos
            </h2>
            <ul>
              <li>
                <strong>
                  Datos de contacto:
                </strong>
                {" tu nombre, WhatsApp y correo, cuando llenas un formulario o creas tu cuenta."}
              </li>
              <li>
                <strong>
                  Datos de tu perfil:
                </strong>
                {" tus respuestas a las preguntas de filtro (estado de cuenta, pasaporte, estudios o trabajo, y cuándo quieres empezar)."}
              </li>
              <li>
                <strong>
                  Datos de compra:
                </strong>
                {" lo que compraste y la fecha. Los pagos se procesan con Stripe: nosotros no vemos ni guardamos los datos de tu tarjeta."}
              </li>
              <li>
                <strong>
                  Datos de navegación:
                </strong>
                {" usamos cookies y herramientas de medición, como el píxel de Meta y Google Analytics, para saber cómo llegas a nuestra web y mejorar nuestros anuncios."}
              </li>
            </ul>
            <h2>
              3. Para qué usamos tus datos
            </h2>
            <ul>
              <li>
                Contactarte por WhatsApp o correo para tu asesoría, tus simulaciones o tu compra.
              </li>
              <li>
                Revisar tu perfil antes de la asesoría.
              </li>
              <li>
                Enviarte tu libro, tu plan de 30 días y el acceso a tu portal.
              </li>
              <li>
                Darte seguimiento en tu proceso.
              </li>
              <li>
                Enviarte información útil sobre tu proceso. Puedes pedirnos que dejemos de hacerlo cuando quieras.
              </li>
            </ul>
            <h2>
              4. Con quién compartimos tus datos
            </h2>
            <p>
              No vendemos tus datos. Solo los compartimos cuando es necesario para darte el servicio:
            </p>
            <ul>
              <li>
                Con la escuela a la que decides aplicar, cuando nos pides ayuda con tu aplicación.
              </li>
              <li>
                Con proveedores que nos ayudan a operar: pagos (Stripe), mensajería, correo, alojamiento web y cuentas (Vercel y Google Firebase) y medición (Meta y Google Analytics).
              </li>
              <li>
                Cuando la ley nos lo exige.
              </li>
            </ul>
            <h2>
              5. Cuánto tiempo guardamos tus datos
            </h2>
            <p>
              Mientras tengas una cuenta o un proceso activo con nosotros, y después solo el tiempo que exija la ley o que sea necesario para resolver cualquier reclamo.
            </p>
            <h2>
              6. Tus derechos
            </h2>
            <p>
              {"Puedes pedirnos ver, corregir o borrar tus datos, o que dejemos de contactarte. Escríbenos a "}
              <strong>
                services@udreamms.com
              </strong>
              {" y te respondemos en un máximo de 30 días."}
            </p>
            <h2>
              7. Seguridad
            </h2>
            <p>
              Usamos medidas razonables para proteger tu información. Ningún sistema es 100 % seguro, pero trabajamos para cuidar tus datos como si fueran nuestros.
            </p>
            <h2>
              8. Menores de edad
            </h2>
            <p>
              Si tienes menos de 18 años, necesitas la autorización de tu madre, padre o tutor para usar nuestros servicios.
            </p>
            <h2>
              9. Cambios a esta política
            </h2>
            <p>
              Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha de actualización.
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
