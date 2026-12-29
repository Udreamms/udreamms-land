"use client";

import { Inicial } from "@/ui2027/portal/Sesion";
import { medio } from "@/config/medios";
import { DCLogic, css, useDC } from "@/ui2027/dc";
import { rutaVisible } from "@/config/interruptores";
import "./VidaE6.css";

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) { super(props); this.state = { playing: false }; }
renderVals() {
const playing = this.state.playing;
return {
playing: playing,
paused: !playing,
progress: playing ? '28%' : '0%',
time: playing ? '3:24' : '0:00',
toggleLabel: playing ? 'Pausar' : 'Reproducir',
toggle: () => this.setState({ playing: !playing })
};
}
}

export default function VidaE6() {
  const v: any = useDC(Logica);
  return (
    <div className="dc-VidaE6">
      <div style={{ minHeight: "100vh", background: "#FBF6F4", fontFamily: "Jost, Helvetica, sans-serif", color: "#2A1418" }}>
        <header style={{ borderBottom: "1px solid #EBD9D6" }}>
          <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "14px 40px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
            {" "}
            {rutaVisible("/portal/programas/vida-en-estados-unidos") && (
              <a href={"/portal/programas/vida-en-estados-unidos"} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "500" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
                Vida en Estados Unidos
              </a>
            )}
            {" "}
            <span style={{ color: "#C79AA2" }}>
              /
            </span>
            {" "}
            <span style={{ fontSize: "15px", color: "#5A4448" }}>
              Estatus 6 · Cuando terminas tu programa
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
        <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "32px 40px 72px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
          <main style={{ flex: "999 1 640px", minWidth: "0", display: "flex", flexDirection: "column", gap: "26px" }}>
            <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "24px", overflow: "hidden", background: "#000" }}>
              {" "}
              <img src={medio("9108163d16f1898178211a18b3541ef0")} alt="Imagen de referencia del video" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%" }} />
              {" "}
              <div style={{ position: "absolute", inset: "0", background: "rgba(42,20,24,0.45)" }}></div>
              {v.paused && (<>
                <button onClick={v.toggle} aria-label="Reproducir lección" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "104px", height: "104px", borderRadius: "50%", border: "none", background: "#F8CCD7", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 14px rgba(248,204,215,0.22)" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "40px", height: "40px", marginLeft: "6px" }} fill="#4A111D">
                    <path d="M6 3.5l15 8.5-15 8.5z" />
                  </svg>
                </button>
                {" "}
                <span style={{ position: "absolute", left: "28px", top: "24px", display: "flex", alignItems: "center", gap: "8px", background: "#FBF6F4", color: "#2A1418", borderRadius: "999px", padding: "6px 14px", fontSize: "13px", fontWeight: "600" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", border: "1px solid #4A111D", display: "inline-block" }}></span>
                  Estatus 6 · 9 min
                </span>
                {" "}
              </>)}
              <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "18px 24px", display: "flex", flexDirection: "column", gap: "12px", background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.65) 100%)" }}>
                {" "}
                <span style={{ height: "5px", borderRadius: "5px", background: "rgba(251,246,244,0.3)", display: "block" }}>
                  <span style={css("display: block; width: " + String(v.progress ?? "") + "; height: 5px; border-radius: 5px; background: #F8CCD7")}></span>
                </span>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "18px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#FBF6F4" }}>
                  <button onClick={v.toggle} aria-label={v.toggleLabel} style={{ width: "44px", height: "44px", border: "none", background: "transparent", color: "#FBF6F4", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: "0" }}>
                    {v.paused && (<>
                      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="currentColor">
                        <path d="M6 3.5l15 8.5-15 8.5z" />
                      </svg>
                    </>)}
                    {v.playing && (<>
                      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="currentColor">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                      </svg>
                    </>)}
                  </button>
                  {" "}
                  <span>
                    {v.time}{" / 9:00"}
                  </span>
                  {" "}
                  <span style={{ marginLeft: "auto", border: "1px solid rgba(251,246,244,0.4)", borderRadius: "8px", padding: "3px 8px", fontWeight: "600" }}>
                    1x
                  </span>
                  {" "}
                  <span style={{ fontWeight: "600" }}>
                    Subtítulos
                  </span>
                  {" "}
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                  </svg>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "640px" }}>
                {" "}
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                  ESTATUS 6
                </span>
                {" "}
                <h1 style={{ margin: "0", fontSize: "40px", fontWeight: "500", lineHeight: "1.1" }}>
                  {"Cuando terminas tu "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.1em", color: "#99182A" }}>
                    programa
                  </em>
                </h1>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", color: "#4A111D", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "999px", padding: "13px 22px", cursor: "pointer" }}>
                  Marcar como vista
                </button>
                {" "}
                {rutaVisible("/portal/programas/vida-en-estados-unidos") && (
                  <a href={"/portal/programas/vida-en-estados-unidos"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "13px 22px" }}>
                    Volver al programa
                  </a>
                )}
                {" "}
              </div>
            </div>
            <section aria-label="En esta lección aprenderás" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ fontSize: "20px", fontWeight: "500" }}>
                En esta lección aprenderás
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <div style={{ flex: "1 1 200px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", lineHeight: "1", color: "#99182A" }}>
                    01
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                    Cuánto tiempo tienes al terminar
                  </span>
                </div>
                <div style={{ flex: "1 1 200px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", lineHeight: "1", color: "#99182A" }}>
                    02
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                    Tus opciones para seguir estudiando
                  </span>
                </div>
                <div style={{ flex: "1 1 200px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", lineHeight: "1", color: "#99182A" }}>
                    03
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                    Qué hacer si quieres cambiar de estatus
                  </span>
                </div>
              </div>
            </section>
            <section aria-label="Tu siguiente paso" style={{ background: "#4A111D", color: "#FBF6F4", borderRadius: "26px", padding: "32px", display: "flex", flexDirection: "column", gap: "22px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "600px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.18em", color: "#F8CCD7" }}>
                  TU SIGUIENTE PASO
                </span>
                <span style={{ fontSize: "32px", fontWeight: "500", lineHeight: "1.1" }}>
                  {"Planifica tu "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                    siguiente paso
                  </em>
                </span>
                <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.55", color: "#E9CFD3" }}>
                  Al terminar tu programa tienes 60 días para salir del país, empezar un nuevo programa o cambiar de estatus.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7" }}>
                  TUS OPCIONES
                </span>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "10px" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "13px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                    <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                    <span style={{ fontSize: "16px" }}>
                      Seguir estudiando con un nuevo I-20
                    </span>
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "13px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                    <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                    <span style={{ fontSize: "16px" }}>
                      Cambiar de estatus (consulta a un abogado de inmigración)
                    </span>
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "13px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                    <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                    <span style={{ fontSize: "16px" }}>
                      Regresar a tu país dentro de los 60 días
                    </span>
                  </label>
                </div>
              </div>
            </section>
          </main>
          <aside style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", overflow: "hidden" }}>
              <div style={{ padding: "20px 22px", display: "flex", flexDirection: "column", gap: "10px", borderBottom: "1px solid #EBD9D6" }}>
                {" "}
                <span style={{ fontSize: "18px", fontWeight: "500" }}>
                  Vida en Estados Unidos
                </span>
                {" "}
                <span style={{ height: "5px", borderRadius: "5px", background: "#F6E6E3", display: "block" }}>
                  <span style={{ display: "block", width: "100%", height: "5px", borderRadius: "5px", background: "#4A111D" }}></span>
                </span>
                {" "}
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                  15 de 15 lecciones
                </span>
                {" "}
              </div>
              <div style={{ display: "flex", flexDirection: "column", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px" }}>
                {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-1") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/clase-1"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      0 Bienvenida
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      4:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-2") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/clase-2"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      1 Licencia de conducir
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      10:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-3") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/clase-3"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      2 Cuenta bancaria
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      8:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-4") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/clase-4"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      3 Puntaje de crédito
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      12:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-5") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/clase-5"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      4 Número ITIN
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      9:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-6") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/clase-6"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      5 Impuestos
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      11:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-7") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/clase-7"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      6 Vivienda
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      12:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-8") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/clase-8"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      7 Transporte
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      8:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/clase-9") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/clase-9"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      8 Vida diaria
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      10:00
                    </span>
                  </a>
                )}
                <div style={{ padding: "14px 22px 6px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A", borderTop: "1px solid #EBD9D6" }}>
                  CUIDA TU ESTATUS
                </div>
                {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-1") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/extra-1"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      1 Horas de clase y asistencia
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      6:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-2") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/extra-2"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      2 Tu I-20 al día
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      8:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-3") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/extra-3"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      3 Cambiar de escuela
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      7:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-4") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/extra-4"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      4 Viajar y volver
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      7:00
                    </span>
                  </a>
                )}
                {rutaVisible("/portal/programas/vida-en-estados-unidos/extra-5") && (
                  <a href={"/portal/programas/vida-en-estados-unidos/extra-5"} style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span style={{ flex: "1" }}>
                      5 Si cambias de dirección
                    </span>
                    <span style={{ color: "#5A4448" }}>
                      4:00
                    </span>
                  </a>
                )}
                <div style={{ padding: "11px 22px", display: "flex", gap: "12px", alignItems: "center", background: "#F6E6E3", fontWeight: "600" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="#4A111D">
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    6 Cuando terminas tu programa
                  </span>
                  <span>
                    9:00
                  </span>
                </div>
              </div>
            </div>
            <div style={{ background: "#F6E6E3", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                ¿DUDAS SOBRE TU ESTATUS?
              </span>
              <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.5" }}>
                Para tu caso puntual, habla con el encargado de estudiantes internacionales de tu escuela o con un abogado de inmigración. Esta lección es información general, no asesoría legal.
              </p>
            </div>
            <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                TERMINASTE EL PROGRAMA
              </span>
              <p style={{ margin: "0", fontSize: "20px", fontWeight: "500", lineHeight: "1.25" }}>
                ¿Quieres seguir creciendo?
              </p>
              <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                En Siguiente nivel encuentras masterclasses de crédito, inversiones, impuestos y negocios para cuando estés listo.
              </p>
              {rutaVisible("/portal/siguiente-nivel") && (
                <a href={"/portal/siguiente-nivel"} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderBottom: "2px solid #F8CCD7" }}>
                  Conocer Siguiente nivel →
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
