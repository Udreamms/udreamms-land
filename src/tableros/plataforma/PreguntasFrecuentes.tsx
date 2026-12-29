"use client";

import { Inicial } from "@/ui2027/portal/Sesion";
import "./PreguntasFrecuentes.css";

/** Muestra solo las preguntas que contienen lo que se escribe (sin tildes ni mayúsculas). */
const sinTildes = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function buscar(e: React.FormEvent<HTMLInputElement>) {
  const q = sinTildes(e.currentTarget.value.trim());
  const raiz = e.currentTarget.closest(".dc-PreguntasFrecuentes");
  raiz?.querySelectorAll("details").forEach((d) => {
    (d as HTMLElement).style.display = !q || sinTildes(d.textContent || "").includes(q) ? "" : "none";
  });
}

export default function PreguntasFrecuentes() {
  return (
    <div className="dc-PreguntasFrecuentes">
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
              Preguntas frecuentes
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
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "56px 40px 80px", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", textAlign: "center" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.18em", color: "#99182A" }}>
              PREGUNTAS FRECUENTES
            </span>
            <h1 style={{ margin: "0", fontSize: "44px", fontWeight: "500", lineHeight: "1.1" }}>
              {"¿En qué te "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.1em", color: "#99182A" }}>
                ayudamos
              </em>
              ?
            </h1>
            <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", color: "#5A4448" }}>
              Busca tu duda sobre el proceso de tu visa de estudiante.
            </p>
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: "14px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "999px", padding: "8px 8px 8px 24px", boxShadow: "0 12px 30px rgba(74,17,29,0.08)" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input type="search" onInput={buscar} aria-label="Buscar en preguntas frecuentes" placeholder="Escribe tu pregunta, por ejemplo: ¿cuánto cuesta el SEVIS?" style={{ flex: "1", border: "none", background: "transparent", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", color: "#2A1418", padding: "10px 0", outline: "none" }} />
            <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "12px 22px" }}>
              Buscar
            </span>
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px" }}>
            <a href={"#Todas"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "#4A111D", color: "#FBF6F4" }}>
              Todas
            </a>
            <a href={"#Escuela"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "#FFFFFF", color: "#4A111D", border: "1px solid #EBD9D6" }}>
              Escuela
            </a>
            <a href={"#SEVIS"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "#FFFFFF", color: "#4A111D", border: "1px solid #EBD9D6" }}>
              SEVIS
            </a>
            <a href={"#DS-160"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "#FFFFFF", color: "#4A111D", border: "1px solid #EBD9D6" }}>
              DS-160
            </a>
            <a href={"#Cita"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "#FFFFFF", color: "#4A111D", border: "1px solid #EBD9D6" }}>
              Cita
            </a>
            <a href={"#Carpeta"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "#FFFFFF", color: "#4A111D", border: "1px solid #EBD9D6" }}>
              Carpeta
            </a>
            <a href={"#Entrevista"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "#FFFFFF", color: "#4A111D", border: "1px solid #EBD9D6" }}>
              Entrevista
            </a>
          </div>
          <section id="Escuela" style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "22px 26px 4px", display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A", paddingBottom: "10px" }}>
              ESCUELA
            </span>
            <details open style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Puedo aplicar a una escuela que no está en la lista?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Sí, siempre que esté certificada para recibir estudiantes con visa F-1. Lo puedes revisar en el buscador oficial del gobierno de EE. UU. (Study in the States).
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Necesito saber inglés para aplicar?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                No. Las escuelas de inglés reciben estudiantes desde nivel básico. Al llegar te hacen una prueba para ubicarte en tu nivel.
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Cuánto tarda en llegar mi I-20?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Depende de cada escuela. Te lo envían por correo cuando aprueban tu solicitud y tu pago de inscripción.
              </p>
            </details>
          </section>
          <section id="SEVIS" style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "22px 26px 4px", display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A", paddingBottom: "10px" }}>
              SEVIS
            </span>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Cuánto cuesta el pago SEVIS?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Para la visa F-1 el pago I-901 es de $350. Revisa siempre el monto en la página oficial antes de pagar.
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  Pagué y perdí mi comprobante, ¿qué hago?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Puedes volver a descargarlo en la página oficial del I-901 con tu número SEVIS, que aparece en tu I-20.
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Mi cónyuge e hijos (F-2) también pagan SEVIS?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                No. Solo paga el estudiante titular de la visa F-1.
              </p>
            </details>
          </section>
          <section id="DS-160" style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "22px 26px 4px", display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A", paddingBottom: "10px" }}>
              DS-160
            </span>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Puedo guardar el formulario y seguir después?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Sí. Anota tu número de solicitud (Application ID) y tus respuestas de seguridad para volver a entrar.
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  Me equivoqué después de enviarlo, ¿qué hago?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Una vez enviado no se puede editar. Tienes que llenar uno nuevo y usar el número de confirmación nuevo al agendar tu cita.
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Cada familiar llena su propio DS-160?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Sí. Cada persona que viaja, incluidos los niños, necesita su propio formulario.
              </p>
            </details>
          </section>
          <section id="Cita" style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "22px 26px 4px", display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A", paddingBottom: "10px" }}>
              CITA
            </span>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Qué hago si no hay fechas disponibles?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Revisa la página de citas todos los días: se liberan cupos constantemente, sobre todo temprano en la mañana.
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Puedo cambiar la fecha de mi cita?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Sí, desde la misma página donde la agendaste. Hay un límite de cambios, así que elige con cuidado.
              </p>
            </details>
          </section>
          <section id="Carpeta" style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "22px 26px 4px", display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A", paddingBottom: "10px" }}>
              CARPETA
            </span>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Cuánto dinero necesito en el estado de cuenta?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Recomendamos un mínimo de $10,000. Puede ser tuyo o de hasta 3 patrocinadores.
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Llevo originales o copias?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Lleva los originales y una copia de cada documento, ordenados como en la lección 5.
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Qué son los documentos de apoyo?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Son los que muestran tus lazos con tu país: trabajo, familia, empresa o propiedades. Lleva los que apliquen a tu caso.
              </p>
            </details>
          </section>
          <section id="Entrevista" style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "22px 26px 4px", display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A", paddingBottom: "10px" }}>
              ENTREVISTA
            </span>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿La entrevista es en inglés?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                No necesariamente. En los consulados de Latinoamérica normalmente es en español.
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Cuánto dura la entrevista?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Unos pocos minutos. Por eso es clave responder claro, corto y con la verdad.
              </p>
            </details>
            <details style={{ borderTop: "1px solid #EBD9D6" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 4px", cursor: "pointer", fontSize: "18px", fontWeight: "500" }}>
                <span style={{ flex: "1" }}>
                  ¿Qué pasa si me niegan la visa?
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 40px 20px 4px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.6", color: "#5A4448" }}>
                Puedes volver a aplicar. Antes, revisa qué pudo fallar (lazos, fondos o respuestas) para llegar mejor preparado.
              </p>
            </details>
          </section>
          <p style={{ margin: "0", textAlign: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
            Información general sobre el proceso. No es asesoría legal.
          </p>
        </div>
      </div>
    </div>
  );
}
