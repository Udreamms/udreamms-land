"use client";

import VideoProtegido from "@/ui2027/portal/VideoProtegido";
import { rutaClase, useProgreso } from "@/ui2027/portal/progreso";
import { ENLACES, enlace } from "@/config/enlaces";
import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { medio } from "@/config/medios";
import { DCLogic, useDC } from "@/ui2027/dc";
import { rutaVisible } from "@/config/interruptores";
import "./ProgramaProceso.css";

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) { super(props); this.state = { hero: false }; }
renderVals() { return {
heroOn: this.state.hero, heroOff: !this.state.hero,
playHero: () => this.setState({ hero: true }),
closeHero: () => this.setState({ hero: false })
}; }
}

export default function ProgramaProceso() {
  const pr = useProgreso();
  const v: any = useDC(Logica);
  return (
    <div className="dc-ProgramaProceso">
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
            <a href={"/portal/programas/proceso-de-visa"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", background: "#4A111D", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <main style={{ flex: "999 1 640px", minWidth: "0", padding: "36px 48px 64px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px", maxWidth: "1240px" }}>
          <nav aria-label="Ruta" style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448", display: "flex", gap: "8px" }}>
            <a href={"/portal"} style={{ color: "#5A4448" }}>
              Mis programas
            </a>
            <span>
              /
            </span>
            <span style={{ color: "#2A1418", fontWeight: "600" }}>
              Proceso migratorio
            </span>
          </nav>
          <section aria-label="Programa Proceso migratorio, con Uli" style={{ position: "relative", overflow: "hidden", background: "#14080B", color: "#FBF6F4", borderRadius: "28px" }}>
            {v.heroOff && (<>
              <div style={{ position: "relative", minHeight: "540px", display: "flex", alignItems: "center" }}>
                {" "}
                <img src={medio("d7de4519c917bac71bfae70296f40512")} alt="Programa Proceso migratorio, con Uli" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "right center" }} />
                {" "}
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(20,8,11,0.92) 0%, rgba(20,8,11,0.7) 32%, rgba(20,8,11,0) 62%)" }}></span>
                {" "}
                <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "160px", background: "linear-gradient(180deg, rgba(20,8,11,0) 0%, #14080B 100%)" }}></span>
                {" "}
                <div style={{ position: "relative", padding: "56px 56px 72px", maxWidth: "640px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  {" "}
                  <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "600", letterSpacing: "0.32em", color: "#F8CCD7" }}>
                    <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F8CCD7", display: "inline-block" }}></span>
                    PROGRAMA 01
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "64px", fontWeight: "600", letterSpacing: "0.04em", lineHeight: "0.95", color: "#FBF6F4", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}>
                      PROCESO
                      <br />
                      MIGRATORIO
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                    <span style={{ fontWeight: "700", color: "#F8CCD7" }}>
                      Con Uli
                    </span>
                    <span>
                      ·
                    </span>
                    <span style={{  }}>
                      9 clases
                    </span>
                    <span>
                      ·
                    </span>
                    <span style={{  }}>
                      En español
                    </span>
                  </span>
                  {" "}
                  <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55", color: "#E9CFD3" }}>
                    Todo para obtener tu visa de estudiante, paso a paso: desde elegir tu escuela hasta el día de tu entrevista.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "380px" }}>
                    <span style={{ height: "5px", borderRadius: "5px", background: "rgba(251,246,244,0.25)", display: "block" }}>
                      <span style={{ display: "block", width: `${Math.max(pr.porcentaje, 4)}%`, height: "5px", borderRadius: "5px", background: "#F8CCD7" }}></span>
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                      {`Vas en la clase ${pr.actual} de 9`}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
                    <button onClick={v.playHero} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", background: "#FBF6F4", color: "#14080B", border: "none", cursor: "pointer", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "700", fontSize: "18px", padding: "14px 30px 14px 24px", borderRadius: "8px" }}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="#14080B">
                        <path d="M6 3.5l15 8.5-15 8.5z" />
                      </svg>
                      Ver bienvenida
                    </button>
                    <a href={rutaClase(pr.actual)} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", background: "rgba(251,246,244,0.22)", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "700", fontSize: "18px", padding: "14px 28px 14px 22px", borderRadius: "8px" }}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                      {pr.actual === 1 && !pr.vista(1) ? "Empezar clase 1" : `Continuar clase ${pr.actual}`}
                    </a>
                  </div>
                </div>
              </div>
            </>)}
            {v.heroOn && (<>
              <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", maxHeight: "82vh", background: "#000" }}>
                <VideoProtegido id="2027308ac066b85235c0833055e2fcf7" poster={medio("9cf39f948ef8eec459d3923e5936cdbc")} controls autoPlay playsInline preload="auto" aria-label="Bienvenida al programa Proceso migratorio, con Uli" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#000" }} />
                <button onClick={v.closeHero} aria-label="Cerrar video" style={{ position: "absolute", top: "18px", right: "18px", width: "44px", height: "44px", borderRadius: "50%", border: "none", cursor: "pointer", background: "rgba(20,8,11,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            </>)}
          </section>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start" }}>
            <section style={{ flex: "999 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
              <h2 style={{ margin: "0 0 6px", fontSize: "26px", fontWeight: "500" }}>
                Lecciones
              </h2>
              {" "}
              <a href={"/portal/programas/proceso-de-visa/clase-1"} style={{ display: "flex", alignItems: "center", gap: "18px", ...(pr.actual === 1 && !pr.vista(1) ? { background: "#F6E6E3", border: "1px solid #F8CCD7" } : { background: "#FFFFFF", border: "1px solid #EBD9D6" }), borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                  <img src={medio("016c7591a608bf820ed7a06e2ddca434")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                    1:40
                  </span>
                </span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                    Lección 1
                  </span>
                  <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                    Bienvenida
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    Cómo funciona el curso y cómo aprovecharlo
                  </span>
                </span>
                {pr.vista(1) ? (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                ) : pr.actual === 1 ? (
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "7px 14px", flex: "none" }}>
                  Continuar
                </span>
                ) : (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                )}
              </a>
              {" "}
              <a href={"/portal/programas/proceso-de-visa/clase-2"} style={{ display: "flex", alignItems: "center", gap: "18px", ...(pr.actual === 2 && !pr.vista(2) ? { background: "#F6E6E3", border: "1px solid #F8CCD7" } : { background: "#FFFFFF", border: "1px solid #EBD9D6" }), borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                  <img src={medio("47e8476a2251f3212f38540238ec7841")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                    3:50
                  </span>
                </span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                    Lección 2
                  </span>
                  <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                    Elige tu escuela y aplica
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    MILA, Lumos, UCEDA y Talk, con el código Udreamms
                  </span>
                </span>
                {pr.vista(2) ? (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                ) : pr.actual === 2 ? (
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "7px 14px", flex: "none" }}>
                  Continuar
                </span>
                ) : (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                )}
              </a>
              {" "}
              <a href={"/portal/programas/proceso-de-visa/clase-3"} style={{ display: "flex", alignItems: "center", gap: "18px", ...(pr.actual === 3 && !pr.vista(3) ? { background: "#F6E6E3", border: "1px solid #F8CCD7" } : { background: "#FFFFFF", border: "1px solid #EBD9D6" }), borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                  <img src={medio("3f57c322f7f6d6472d151fec30802ef2")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                    3:16
                  </span>
                </span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                    Lección 3
                  </span>
                  <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                    Tarifa SEVIS
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    Cómo pagarlo paso a paso, sin errores
                  </span>
                </span>
                {pr.vista(3) ? (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                ) : pr.actual === 3 ? (
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "7px 14px", flex: "none" }}>
                  Continuar
                </span>
                ) : (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                )}
              </a>
              {" "}
              <a href={"/portal/programas/proceso-de-visa/clase-4"} style={{ display: "flex", alignItems: "center", gap: "18px", ...(pr.actual === 4 && !pr.vista(4) ? { background: "#F6E6E3", border: "1px solid #F8CCD7" } : { background: "#FFFFFF", border: "1px solid #EBD9D6" }), borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                  <img src={medio("daffeb34351334e8e133254752d07ad9")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                    3:12
                  </span>
                </span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                    Lección 4
                  </span>
                  <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                    DS-160
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    Cada pregunta explicada en pantalla
                  </span>
                </span>
                {pr.vista(4) ? (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                ) : pr.actual === 4 ? (
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "7px 14px", flex: "none" }}>
                  Continuar
                </span>
                ) : (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                )}
              </a>
              {" "}
              <a href={"/portal/programas/proceso-de-visa/clase-5"} style={{ display: "flex", alignItems: "center", gap: "18px", ...(pr.actual === 5 && !pr.vista(5) ? { background: "#F6E6E3", border: "1px solid #F8CCD7" } : { background: "#FFFFFF", border: "1px solid #EBD9D6" }), borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                  <img src={medio("929ce9a28291448c8e89ea23bd1688bc")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                    3:00
                  </span>
                </span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                    Lección 5
                  </span>
                  <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                    Paga y agenda tu cita
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    Cómo agendar y pagar tu cita
                  </span>
                </span>
                {pr.vista(5) ? (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                ) : pr.actual === 5 ? (
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "7px 14px", flex: "none" }}>
                  Continuar
                </span>
                ) : (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                )}
              </a>
              {" "}
              <a href={"/portal/programas/proceso-de-visa/clase-6"} style={{ display: "flex", alignItems: "center", gap: "18px", ...(pr.actual === 6 && !pr.vista(6) ? { background: "#F6E6E3", border: "1px solid #F8CCD7" } : { background: "#FFFFFF", border: "1px solid #EBD9D6" }), borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                  <img src={medio("c9698ddc7792a12ae763f4a60c05495a")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                    3:12
                  </span>
                </span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                    Lección 6
                  </span>
                  <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                    Tu entrevista
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    Cómo es el día de tu cita y qué llevar en tu carpeta
                  </span>
                </span>
                {pr.vista(6) ? (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                ) : pr.actual === 6 ? (
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "7px 14px", flex: "none" }}>
                  Continuar
                </span>
                ) : (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                )}
              </a>
              {" "}
              <a href={"/portal/programas/proceso-de-visa/clase-7"} style={{ display: "flex", alignItems: "center", gap: "18px", ...(pr.actual === 7 && !pr.vista(7) ? { background: "#F6E6E3", border: "1px solid #F8CCD7" } : { background: "#FFFFFF", border: "1px solid #EBD9D6" }), borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                  <img src={medio("336226020bda53e103518481500fc2cc")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                    3:05
                  </span>
                </span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                    Lección 7
                  </span>
                  <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                    Las preguntas del cónsul
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    Practica las 12 preguntas en voz alta
                  </span>
                </span>
                {pr.vista(7) ? (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                ) : pr.actual === 7 ? (
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "7px 14px", flex: "none" }}>
                  Continuar
                </span>
                ) : (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                )}
              </a>
              {" "}
              <a href={"/portal/programas/proceso-de-visa/clase-8"} style={{ display: "flex", alignItems: "center", gap: "18px", ...(pr.actual === 8 && !pr.vista(8) ? { background: "#F6E6E3", border: "1px solid #F8CCD7" } : { background: "#FFFFFF", border: "1px solid #EBD9D6" }), borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                  <img src={medio("29cbbdb8c098dd58df4ce1b30df09266")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                    2:38
                  </span>
                </span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                    Lección 8
                  </span>
                  <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                    Si te niegan la visa
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    Qué significa, qué cambiar y cuándo volver a aplicar
                  </span>
                </span>
                {pr.vista(8) ? (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                ) : pr.actual === 8 ? (
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "7px 14px", flex: "none" }}>
                  Continuar
                </span>
                ) : (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                )}
              </a>
              {" "}
              <a href={"/portal/programas/proceso-de-visa/clase-9"} style={{ display: "flex", alignItems: "center", gap: "18px", ...(pr.actual === 9 && !pr.vista(9) ? { background: "#F6E6E3", border: "1px solid #F8CCD7" } : { background: "#FFFFFF", border: "1px solid #EBD9D6" }), borderRadius: "20px", padding: "12px 20px 12px 12px", color: "#2A1418" }}>
                <span style={{ position: "relative", width: "132px", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden", flex: "none", display: "block" }}>
                  <img src={medio("d84b68deda9c65cfdefeb06cce3f8cc9")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <span style={{ position: "absolute", right: "8px", bottom: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(251,246,244,0.92)", color: "#2A1418", borderRadius: "6px", padding: "2px 6px" }}>
                    2:49
                  </span>
                </span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                    Lección 9
                  </span>
                  <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.2" }}>
                    Prepara tu viaje
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    Lo que revisas y llevas antes de volar
                  </span>
                </span>
                {pr.vista(9) ? (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                ) : pr.actual === 9 ? (
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "7px 14px", flex: "none" }}>
                  Continuar
                </span>
                ) : (
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #EBD9D6", boxSizing: "border-box", flex: "none" }}></span>
                )}
              </a>
              {" "}
            </section>
            <aside style={{ flex: "1 1 290px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ background: "#F6E6E3", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                  PARA LLEGAR MÁS SEGURO
                </span>
                {" "}
                <p style={{ margin: "0", fontSize: "22px", fontWeight: "500", lineHeight: "1.2" }}>
                  Entrevista en vivo con un agente
                </p>
                <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.5" }}>
                  Practica 1 a 1, por videollamada y en español. Llegas a tu cita sabiendo qué esperar.
                </p>
                {" "}
                <a href={enlace(ENLACES.stripeSimulaciones, "#simulaciones")} style={{ alignSelf: "flex-start", background: "#4A111D", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "15px", padding: "13px 22px", borderRadius: "999px" }}>
                  Agendar por $7
                </a>
                {" "}
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "22px 26px", display: "flex", alignItems: "center", gap: "16px" }}>
                {" "}
                <span style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#F8CCD7", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="#4A111D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </svg>
                </span>
                {" "}
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "500" }}>
                    ¿Tienes una duda?
                  </span>
                  <a href={"/portal/preguntas-frecuentes"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                    Busca en preguntas frecuentes
                  </a>
                </span>
                {" "}
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
