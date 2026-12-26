"use client";

import BotonVisaAprobada from "@/ui2027/portal/BotonVisaAprobada";
import SiguienteNivelPronto from "@/ui2027/portal/SiguienteNivelPronto";
import { rutaClase, useProgreso } from "@/ui2027/portal/progreso";
import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { medio } from "@/config/medios";
import { DCLogic, useDC } from "@/ui2027/dc";
import { rutaVisible } from "@/config/interruptores";
import "./InicioCelular.css";

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) { super(props); this.state = { hero: false }; }
renderVals() { return {
heroOn: this.state.hero, heroOff: !this.state.hero,
playHero: () => this.setState({ hero: true }),
closeHero: () => this.setState({ hero: false })
}; }
}

export default function InicioCelular() {
  const pr = useProgreso();
  const v: any = useDC(Logica);
  return (
    <div className="dc-InicioCelular">
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#FBF6F4", color: "#2A1418", fontFamily: "Jost, Helvetica, sans-serif" }}>
        <header style={{ position: "sticky", top: "0", zIndex: "5", background: "#FBF6F4", display: "flex", alignItems: "center", gap: "10px", padding: "14px 20px", borderBottom: "1px solid #EBD9D6" }}>
          <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "30px", height: "30px", flex: "none" }}>
            <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#4A111D" strokeWidth="20" strokeLinecap="round" />
            <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
          </svg>
          <span style={{ fontSize: "15px", fontWeight: "500", letterSpacing: "0.24em", color: "#4A111D" }}>
            UDREAMMS
          </span>
          <span style={{ marginLeft: "auto", width: "34px", height: "34px", borderRadius: "50%", background: "#4A111D", border: "2px solid #F8CCD7", color: "#FBF6F4", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "13px", boxSizing: "border-box" }}>
            <Inicial />
          </span>
        </header>
        <main style={{ flex: "1", padding: "22px 20px 28px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <h1 style={{ margin: "0", fontSize: "34px", fontWeight: "500", lineHeight: "1.1" }}>
            {"Hola, "}
            <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
              <Nombre />
            </em>
          </h1>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "999px", padding: "12px 18px" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input type="search" aria-label="Buscar una lección" placeholder="Buscar una lección" style={{ flex: "1", minWidth: "0", border: "none", background: "transparent", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", outline: "none" }} />
          </label>
          <section aria-label="Bienvenida a la plataforma Udreamms, con Uli" style={{ position: "relative", overflow: "hidden", background: "#14080B", color: "#FBF6F4", borderRadius: "22px", display: "flex", flexDirection: "column" }}>
            {v.heroOff && (<>
              <div style={{ position: "relative", aspectRatio: "4 / 5", overflow: "hidden" }}>
                {" "}
                <img src={medio("6a8f76aec1128da7d3abd0ab8cad35ba")} alt="Bienvenida a la plataforma Udreamms, con Uli" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
                {" "}
                <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "70%", background: "linear-gradient(180deg, rgba(20,8,11,0) 0%, rgba(20,8,11,0.85) 55%, #14080B 100%)" }}></span>
                {" "}
                <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "0 18px 18px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", textAlign: "center" }}>
                  {" "}
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.3em", color: "#F8CCD7" }}>
                    EMPIEZA AQUÍ · CON ULI · 2 MIN
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontSize: "40px", fontWeight: "600", letterSpacing: "0.04em", lineHeight: "0.95" }}>
                      BIENVENIDO
                    </span>
                    <span style={{ fontSize: "12px", fontWeight: "500", letterSpacing: "0.5em", color: "#E9CFD3" }}>
                      A TU PLATAFORMA
                    </span>
                  </span>
                  {" "}
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                    Qué es Udreamms y cómo sacarle provecho
                  </span>
                  {" "}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "10px", width: "100%", marginTop: "6px" }}>
                    <button onClick={v.playHero} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", background: "#FBF6F4", color: "#14080B", border: "none", cursor: "pointer", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "700", fontSize: "15px", padding: "12px 10px", borderRadius: "8px" }}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="#14080B">
                        <path d="M6 3.5l15 8.5-15 8.5z" />
                      </svg>
                      Reproducir
                    </button>
                  </div>
                </div>
              </div>
            </>)}
            {v.heroOn && (<>
              <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", background: "#000" }}>
                <video src={medio("ab4e1dbe0efd2b98e713f29da2dc0305")} poster={medio("d0914c22df870cb5076d2bf704518bef")} controls autoPlay playsInline preload="auto" aria-label="Video de bienvenida a la plataforma Udreamms, con Uli" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#000" }} />
                <button onClick={v.closeHero} aria-label="Cerrar video" style={{ position: "absolute", top: "10px", right: "10px", width: "36px", height: "36px", borderRadius: "50%", border: "none", cursor: "pointer", background: "rgba(20,8,11,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            </>)}
          </section>
          <BotonVisaAprobada />
          <section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "500" }}>
              Mis programas
            </h2>
            <a href={rutaClase(pr.actual)} style={{ display: "flex", flexDirection: "column", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", overflow: "hidden" }}>
              <span style={{ position: "relative", aspectRatio: "16 / 8", display: "block" }}>
                <img src={medio("d84b68deda9c65cfdefeb06cce3f8cc9")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </span>
              <span style={{ padding: "16px 18px 18px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ fontSize: "20px", fontWeight: "500" }}>
                  Proceso migratorio
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                  9 lecciones · De elegir tu escuela a tu cita
                </span>
                <span style={{ height: "5px", borderRadius: "5px", background: "#F6E6E3", display: "block" }}>
                  <span style={{ display: "block", width: `${Math.max(pr.porcentaje, 4)}%`, height: "5px", borderRadius: "5px", background: "#4A111D" }}></span>
                </span>
                <span style={{ alignSelf: "flex-start", marginTop: "4px", background: "#4A111D", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "11px 18px" }}>
                  {pr.actual === 1 && !pr.vista(1) ? "Empezar: lección 1" : `Continuar: lección ${pr.actual}`}
                </span>
              </span>
            </a>
            {rutaVisible("/portal/programas/vida-en-estados-unidos") && (
            <div style={{ display: "flex", flexDirection: "column", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", overflow: "hidden" }}>
              <span style={{ position: "relative", aspectRatio: "16 / 8", display: "block" }}>
                <img src={medio("d8fc0f7abbafd69122ab233c96632d72")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(0.5)" }} />
                <span style={{ position: "absolute", inset: "0", background: "rgba(42,20,24,0.45)" }}></span>
                <span style={{ position: "absolute", left: "14px", top: "14px", display: "flex", alignItems: "center", gap: "6px", background: "#FBF6F4", color: "#4A111D", borderRadius: "999px", padding: "5px 11px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#4A111D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                  Se abre al aprobar tu visa
                </span>
              </span>
              <span style={{ padding: "16px 18px 18px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ fontSize: "20px", fontWeight: "500" }}>
                  Vida en Estados Unidos
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                  15 lecciones · Banco, crédito, impuestos y tu estatus
                </span>
                {rutaVisible("/portal/programas/vida-en-estados-unidos") && (
                  <a href={"/portal/programas/vida-en-estados-unidos"} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#4A111D", borderBottom: "2px solid #F8CCD7" }}>
                    Ver qué incluye
                  </a>
                )}
              </span>
            </div>
            )}
          </section>
          <a href={"/portal/recomienda"} style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#F6E6E3", borderRadius: "20px", padding: "20px", color: "#2A1418" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
                <path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1zM12 7c1.5-3 5-3 5-1s-3 1-5 1z" />
              </svg>
              <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A" }}>
                RECOMIENDA Y GANA
              </span>
            </span>
            <span style={{ fontSize: "20px", fontWeight: "500", lineHeight: "1.2" }}>
              {"¿Conoces a alguien que quiere estudiar en EE. UU.? "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                Gana hasta $50
              </em>
            </span>
            <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
              Tu amigo tiene hasta $50 de descuento y tú ganas por cada persona que se inscribe.
            </span>
            <span style={{ alignSelf: "flex-start", marginTop: "4px", background: "#4A111D", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "11px 18px" }}>
              Compartir mi enlace
            </span>
          </a>
        </main>
        <nav aria-label="Menú principal" style={{ position: "sticky", bottom: "0", zIndex: "5", display: "flex", background: "#4A111D", borderTop: "1px solid rgba(251,246,244,0.12)", paddingBottom: "14px" }}>
          <a href={"/portal"} aria-label="Inicio" aria-current="page" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "#F8CCD7", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "700", textAlign: "center", lineHeight: "1.1" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
            </svg>
            Inicio
          </a>
          <a href={"/portal/mi-proceso"} aria-label="Mi proceso" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "500", textAlign: "center", lineHeight: "1.1" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 4h6l1 2h3v15H5V6h3z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            Mi proceso
          </a>
          <a href={"/portal/programas/proceso-de-visa"} aria-label="Programas" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "500", textAlign: "center", lineHeight: "1.1" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M10 9l5 3-5 3z" />
            </svg>
            Programas
          </a>
          {rutaVisible("/portal/siguiente-nivel") ? (
            <a href={"/portal/siguiente-nivel"} aria-label="Siguiente nivel" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "500", textAlign: "center", lineHeight: "1.1" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
              </svg>
              Siguiente nivel
            </a>
          ) : <SiguienteNivelPronto style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "500", textAlign: "center", lineHeight: "1.1" }} />}
        </nav>
      </div>
    </div>
  );
}
