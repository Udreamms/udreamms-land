"use client";

import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { rutaVisible } from "@/config/interruptores";
import "./Comunidad.css";

export default function Comunidad() {
  return (
    <div className="dc-Comunidad">
      <div style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "#FBF6F4", fontFamily: "Jost, Helvetica, sans-serif", color: "#2A1418" }}>
        <aside style={{ flex: "1 1 248px", maxWidth: "280px", background: "#2A1418", color: "#FBF6F4", padding: "28px 18px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 10px" }}>
            <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "34px", height: "34px", flex: "none" }}>
              <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
              <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
            </svg>
            <span style={{ fontWeight: "500", fontSize: "15px", letterSpacing: "0.26em" }}>
              UDREAMMS
            </span>
          </div>
          <nav aria-label="Menú principal" style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "16px", fontWeight: "500" }}>
            {" "}
            <a href={"/portal"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
              </svg>
              Inicio
            </a>
            {" "}
            <a href={"/portal/mi-proceso"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 4h6l1 2h3v15H5V6h3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              Mi proceso
            </a>
            {" "}
            <a href={"/portal/programas/proceso-de-visa"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M10 9l5 3-5 3z" />
              </svg>
              Mis programas
            </a>
            {" "}
            <a href={"/portal/libro"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
                <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
                <path d="M9 8h7" />
              </svg>
              Mi libro digital
            </a>
            {" "}
            {rutaVisible("/portal/siguiente-nivel") && (
              <a href={"/portal/siguiente-nivel"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
                </svg>
                Siguiente nivel
              </a>
            )}
            {" "}
            <a href={"/portal/recomienda"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
                <path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1zM12 7c1.5-3 5-3 5-1s-3 1-5 1z" />
              </svg>
              Recomienda y gana
            </a>
            {" "}
            <a href={"/portal/contacto"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
              </svg>
              Contáctanos
            </a>
            {" "}
          </nav>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {" "}
            <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#C79AA2", padding: "0 14px 6px" }}>
              PRÓXIMAMENTE
            </span>
            {" "}
            <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", fontSize: "15px", color: "#E9CFD3" }}>
              Udreamms+
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="#C79AA2" strokeWidth="2" strokeLinecap="round">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
            {!rutaVisible("/portal/siguiente-nivel") && (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", fontSize: "15px", color: "#E9CFD3" }}>
                Siguiente nivel
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="#C79AA2" strokeWidth="2" strokeLinecap="round">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
            )}
            {!rutaVisible("/portal/programas/vida-en-estados-unidos") && (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", fontSize: "15px", color: "#E9CFD3" }}>
                Vida de estudiante
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="#C79AA2" strokeWidth="2" strokeLinecap="round">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
            )}
            {" "}
          </div>
          <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "12px", padding: "14px", borderTop: "1px solid rgba(251,246,244,0.14)" }}>
            {" "}
            <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#4A111D", border: "2px solid #F8CCD7", boxSizing: "border-box", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "14px" }}>
              <Inicial />
            </span>
            {" "}
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "15px", fontWeight: "500" }}>
                <Nombre />
              </span>
              <a href={"/portal/perfil"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                Mi perfil
              </a>
              <a href={"/portal/recomienda"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7" }}>
                Mi enlace de referido
              </a>
            </span>
            {" "}
          </div>
        </aside>
        <main style={{ flex: "999 1 640px", minWidth: "0" }}>
          <div style={{ background: "#2A1418", color: "#FBF6F4" }}>
            <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "32px 40px 48px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                COMUNIDAD UDREAMMS
              </span>
              {" "}
              <h1 style={{ margin: "0", fontSize: "52px", fontWeight: "500", lineHeight: "1.05", letterSpacing: "-1px" }}>
                {"Estudiantes "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.1em", color: "#F8CCD7" }}>
                  como tú
                </em>
              </h1>
              <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "17px", color: "#F6E6E3", maxWidth: "620px" }}>
                Pregunta, comparte tu avance y conoce a otros latinos que viven lo mismo que tú.
              </p>
            </section>
          </div>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 40px 80px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start" }}>
            <nav aria-label="Temas de la comunidad" style={{ flex: "1 1 200px", maxWidth: "240px", display: "flex", flexDirection: "column", gap: "4px" }}>
              {" "}
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.12em", color: "#5A4448", padding: "0 16px 8px" }}>
                TEMAS
              </span>
              {" "}
              <button style={{ background: "#4A111D", color: "#FBF6F4", border: "none", textAlign: "left", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "16px", fontWeight: "500", padding: "11px 16px", borderRadius: "12px", cursor: "pointer" }}>
                Todo
              </button>
              <button style={{ background: "transparent", color: "#2A1418", border: "none", textAlign: "left", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "16px", fontWeight: "500", padding: "11px 16px", borderRadius: "12px", cursor: "pointer" }}>
                Preséntate
              </button>
              <button style={{ background: "transparent", color: "#2A1418", border: "none", textAlign: "left", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "16px", fontWeight: "500", padding: "11px 16px", borderRadius: "12px", cursor: "pointer" }}>
                Preguntas
              </button>
              <button style={{ background: "transparent", color: "#2A1418", border: "none", textAlign: "left", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "16px", fontWeight: "500", padding: "11px 16px", borderRadius: "12px", cursor: "pointer" }}>
                Mi visa
              </button>
              <button style={{ background: "transparent", color: "#2A1418", border: "none", textAlign: "left", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "16px", fontWeight: "500", padding: "11px 16px", borderRadius: "12px", cursor: "pointer" }}>
                Vida en EE. UU.
              </button>
              <button style={{ background: "transparent", color: "#2A1418", border: "none", textAlign: "left", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "16px", fontWeight: "500", padding: "11px 16px", borderRadius: "12px", cursor: "pointer" }}>
                Anuncios Udreamms
              </button>
              {" "}
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.12em", color: "#5A4448", padding: "20px 16px 8px" }}>
                GRUPOS POR CIUDAD
              </span>
              {" "}
              <button style={{ background: "transparent", color: "#2A1418", border: "none", textAlign: "left", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "16px", fontWeight: "500", padding: "11px 16px", borderRadius: "12px", cursor: "pointer" }}>
                Utah
              </button>
              <button style={{ background: "transparent", color: "#2A1418", border: "none", textAlign: "left", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "16px", fontWeight: "500", padding: "11px 16px", borderRadius: "12px", cursor: "pointer" }}>
                Florida
              </button>
              <button style={{ background: "transparent", color: "#2A1418", border: "none", textAlign: "left", fontFamily: "Jost, Helvetica, sans-serif", fontSize: "16px", fontWeight: "500", padding: "11px 16px", borderRadius: "12px", cursor: "pointer" }}>
                Nueva York
              </button>
            </nav>
            <main style={{ flex: "999 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div role="tablist" aria-label="Secciones de la comunidad" style={{ display: "flex", gap: "8px", borderBottom: "1px solid #EBD9D6" }}>
                <button role="tab" aria-selected="true" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "17px", fontWeight: "500", color: "#2A1418", background: "none", border: "none", borderBottom: "2px solid #4A111D", padding: "10px 4px", marginRight: "20px", cursor: "pointer" }}>
                  Publicaciones
                </button>
                <button role="tab" aria-selected="false" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "17px", fontWeight: "500", color: "#5A4448", background: "none", border: "none", padding: "10px 4px", marginRight: "20px", cursor: "pointer" }}>
                  Encuentros en vivo
                </button>
                <button role="tab" aria-selected="false" style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "17px", fontWeight: "500", color: "#5A4448", background: "none", border: "none", padding: "10px 4px", cursor: "pointer" }}>
                  Grabaciones
                </button>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "18px 20px", display: "flex", alignItems: "center", gap: "14px" }}>
                {" "}
                <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#4A111D", color: "#FBF6F4", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "15px" }}>
                  <Inicial />
                </span>
                {" "}
                <label htmlFor="nuevo" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  Escribe una publicación
                </label>
                <input id="nuevo" placeholder="Escribe algo para la comunidad…" style={{ flex: "1", minWidth: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", border: "1px solid #EBD9D6", background: "#FBF6F4", borderRadius: "999px", padding: "13px 18px", color: "#2A1418" }} />
                <button style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", border: "none", borderRadius: "999px", padding: "13px 20px", cursor: "pointer" }}>
                  Publicar
                </button>
              </div>
              <article style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#4A111D", color: "#F8CCD7", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "15px" }}>
                    U
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", flex: "1" }}>
                    <span style={{ fontSize: "16px", fontWeight: "600" }}>
                      Equipo Udreamms
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                      Anuncios Udreamms
                    </span>
                  </div>
                  <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", color: "#99182A" }}>
                    FIJADO
                  </span>
                </div>
                <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "500", lineHeight: "1.25" }}>
                  Bienvenido a la comunidad: preséntate aquí
                </h3>
                <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55" }}>
                  Cuéntanos de dónde eres, a qué escuela vas o quieres ir y qué quieres lograr este año. Aquí nadie empieza solo.
                </p>
                <div style={{ display: "flex", gap: "22px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448", borderTop: "1px solid #EBD9D6", paddingTop: "12px" }}>
                  <button style={{ background: "none", border: "none", padding: "0", font: "inherit", color: "inherit", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                    </svg>
                    48
                  </button>
                  <button style={{ background: "none", border: "none", padding: "0", font: "inherit", color: "inherit", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
                    </svg>
                    31 comentarios
                  </button>
                </div>
              </article>
              <article style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#F6E6E3", color: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "15px" }}>
                    A
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", flex: "1" }}>
                    <span style={{ fontSize: "16px", fontWeight: "600" }}>
                      Andrea
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                      Perú · Mi visa
                    </span>
                  </div>
                </div>
                <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "500", lineHeight: "1.25" }}>
                  ¡Me aprobaron la visa!
                </h3>
                <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55" }}>
                  Practiqué con la entrevista en vivo y llegué tranquila. La cita duró menos de 5 minutos. Les dejo abajo las preguntas que me hicieron.
                </p>
                <div style={{ display: "flex", gap: "22px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448", borderTop: "1px solid #EBD9D6", paddingTop: "12px" }}>
                  <button style={{ background: "none", border: "none", padding: "0", font: "inherit", color: "inherit", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                    </svg>
                    63
                  </button>
                  <button style={{ background: "none", border: "none", padding: "0", font: "inherit", color: "inherit", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
                    </svg>
                    22 comentarios
                  </button>
                </div>
              </article>
              <article style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#F6E6E3", color: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "15px" }}>
                    M
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", flex: "1" }}>
                    <span style={{ fontSize: "16px", fontWeight: "600" }}>
                      Mateo
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                      Utah · Vida en EE. UU.
                    </span>
                  </div>
                </div>
                <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "500", lineHeight: "1.25" }}>
                  ¿Qué banco les pidió menos papeles para abrir su cuenta?
                </h3>
                <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55" }}>
                  Llegué hace dos semanas y quiero abrir mi cuenta esta semana. ¿Qué les funcionó?
                </p>
                <div style={{ display: "flex", gap: "22px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448", borderTop: "1px solid #EBD9D6", paddingTop: "12px" }}>
                  <button style={{ background: "none", border: "none", padding: "0", font: "inherit", color: "inherit", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                    </svg>
                    9
                  </button>
                  <button style={{ background: "none", border: "none", padding: "0", font: "inherit", color: "inherit", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
                    </svg>
                    14 comentarios
                  </button>
                </div>
              </article>
            </main>
            <aside style={{ flex: "1 1 280px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ background: "#4A111D", color: "#FBF6F4", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7" }}>
                  ENCUENTRO EN VIVO DEL MES
                </span>
                {" "}
                <p style={{ margin: "0", fontSize: "22px", fontWeight: "500", lineHeight: "1.2" }}>
                  Tus preguntas sobre la entrevista
                </p>
                {" "}
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#F6E6E3" }}>
                  [FECHA] · por videollamada · queda grabado
                </span>
                {" "}
                <a href={"#"} style={{ alignSelf: "flex-start", background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "15px", padding: "12px 20px", borderRadius: "999px" }}>
                  Quiero ir
                </a>
                {" "}
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45" }}>
                {" "}
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#5A4448" }}>
                  REGLAS DE LA COMUNIDAD
                </span>
                {" "}
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "7px" }}></span>
                  Respeto siempre. Todos estamos empezando.
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "7px" }}></span>
                  Nada de ventas ni enlaces sin permiso.
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "7px" }}></span>
                  No publiques tus documentos ni datos personales.
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#99182A", flex: "none", marginTop: "7px" }}></span>
                  Para tu caso legal, consulta a un abogado.
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
