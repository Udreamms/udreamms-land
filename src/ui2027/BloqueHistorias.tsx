"use client";

import { ENLACES } from "@/config/enlaces";
import VideoYouTube from "./VideoYouTube";
import { HistoriasEscritorio, HistoriasCelular } from "./HistoriasReales";
import { VIDEO_DIRECTORES } from "@/config/videos";

/** Bloque "Historias reales" completo (testimonios + video de directores), igual al de la Home,
 *  para usarlo en otras páginas como Visa. */
export function SeccionHistoriasEscritorio({ agendar }: { agendar: string }) {
  return (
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
        <HistoriasEscritorio />
        {" "}
        <a href={"#entrevista-directores"} id="entrevista-directores" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px", background: "#FFFFFF", border: "none", borderRadius: "24px", padding: "16px", textDecoration: "none", color: "#2A1418" }}>
          <div style={{ flex: "0 1 360px", width: "100%", aspectRatio: "16 / 9", borderRadius: "16px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <VideoYouTube id={VIDEO_DIRECTORES.id} desde={VIDEO_DIRECTORES.desde} titulo="Directores de escuelas en Estados Unidos hablan de Udreamms" />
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
          <a href={ENLACES.instagram} style={{ fontWeight: "600", fontSize: "16px", color: "#FBF6F4" }}>
            Ver más historias en Instagram
          </a>
          {" "}
          <a href={agendar} style={{ background: "#F8CCD7", color: "#4A111D", textDecoration: "none", fontWeight: "600", fontSize: "16px", padding: "16px 26px", borderRadius: "999px" }}>
            Agenda tu asesoría gratis
          </a>
          {" "}
        </div>
      </div>
    </section>
  );
}

/** Video de directores en celular: misma tarjeta que en computador, apilada. */
export function DirectoresCelular() {
  return (
    <div style={{ marginRight: "20px", display: "flex", flexDirection: "column", gap: "12px", background: "#FFFFFF", borderRadius: "20px", padding: "12px", color: "#2A1418" }}>
      <div style={{ width: "100%", aspectRatio: "16 / 9", borderRadius: "14px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <VideoYouTube id={VIDEO_DIRECTORES.id} desde={VIDEO_DIRECTORES.desde} titulo="Directores de escuelas en Estados Unidos hablan de Udreamms" />
        <div style={{ position: "relative", zIndex: 1, width: "52px", height: "52px", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#2A1418" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "4px 6px 6px" }}>
        <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase" }}>Desde las escuelas</span>
        <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "22px", lineHeight: "1.15" }}>Directores de escuelas en Estados Unidos hablan de Udreamms</span>
        <span style={{ fontSize: "14px", color: "#5A4448" }}>Entrevista completa · 9 minutos</span>
      </div>
    </div>
  );
}

export function SeccionHistoriasCelular({ agendar }: { agendar: string }) {
  return (
    <section id="historias" style={{ background: "#4A111D", padding: "48px 0 48px 20px", display: "flex", flexDirection: "column", gap: "20px" }}>
      <p style={{ margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "1.3px", textTransform: "uppercase", color: "#F8CCD7" }}>
        Historias reales
      </p>
      <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "34px", lineHeight: "1.08", letterSpacing: "-0.6px", margin: "0", color: "#FBF6F4", paddingRight: "20px" }}>
        {"Ellos ya lo hicieron "}
        <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
          realidad
        </em>
      </h2>
      <HistoriasCelular />
      <p style={{ margin: "0", fontSize: "13px", color: "#F1DFD1" }}>
        Desliza para ver más →
      </p>
      <DirectoresCelular />
      <div style={{ paddingRight: "20px" }}>
        <a href={agendar} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "999px", background: "#F8CCD7", color: "#4A111D", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
          Agenda tu asesoría gratis
        </a>
      </div>
    </section>
  );
}
