"use client";

import VideoConPortada from "@/ui2027/VideoConPortada";
import { VIDEO_AGENTE, urlVideoPublico } from "@/config/medios";
import { Fragment } from "react";
import { DCLogic, css, useDC } from "@/ui2027/dc";
import { abrirWhatsAppCita, enviarPaso } from "@/ui2027/embudo";
import "./ReunionCelular.css";

// Los próximos días hábiles a partir de mañana, con el mismo formato del tablero (['Lun', 7]).
function proximosDiasHabiles(n: number): [string, number][] {
  const nombres = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const out: [string, number][] = [];
  const d = new Date();
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push([nombres[d.getDay()], d.getDate()]);
  }
  return out;
}

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) {
super(props);
this.state = { day: 0, time: null, confirmed: false };
}
renderVals() {
const s = this.state;
const D = proximosDiasHabiles(5);
const T = ['9:00 a. m.', '11:30 a. m.', '3:00 p. m.', '5:30 p. m.'];
const on = 'background: #4A111D; color: #FFFFFF; border: 1.5px solid #2A1418;';
const off = 'background: #FFFFFF; color: #2A1418; border: 1.5px solid #EBD9D6;';
const t = s.time === null ? 0 : s.time;
return {
days: D.map((d, i) => ({ dow: d[0], num: d[1], pick: () => this.setState({ day: i }), style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 64px; border-radius: 14px; font-family: inherit; cursor: pointer; ' + (s.day === i ? on : off) })),
times: T.map((label, i) => ({ label, pick: () => this.setState({ time: i }), style: 'min-height: 50px; border-radius: 14px; font-size: 15px; font-weight: 500; font-family: inherit; cursor: pointer; ' + (s.time === i ? on : off) })),
confirm: () => { this.setState({ confirmed: true, time: t }); abrirWhatsAppCita(D[s.day][0], D[s.day][1], T[t]); enviarPaso('agenda', { horario: D[s.day][0] + ' ' + D[s.day][1] + ' · ' + T[t] + ' · zona ' + Intl.DateTimeFormat().resolvedOptions().timeZone }); },
confirmed: s.confirmed,
notConfirmed: !s.confirmed,
slotText: D[s.day][0] + ' ' + D[s.day][1] + ' · ' + T[t] + ' (tu hora local) · 25 minutos'
};
}
}

export default function ReunionCelular() {
  const v: any = useDC(Logica);
  return (
    <div className="dc-ReunionCelular">
      <div style={{ width: "100%", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif" }}>
        <header style={{ padding: "14px 20px", background: "#4A111D" }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
            {" "}
            <a href={"/"} style={{ textDecoration: "none", display: "inline-flex" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "12px", color: "#FBF6F4" }} aria-label="Udreamms">
                <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "30px", height: "30px", flex: "none" }}>
                  <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
                  <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
                </svg>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "14px", letterSpacing: "0.28em", lineHeight: "1" }}>
                  UDREAMMS
                </span>
              </span>
            </a>
            {" "}
            <span style={{ fontSize: "12px", color: "#F6E6E3" }}>
              Paso 3 de 3
            </span>
            {" "}
          </div>
        </header>
        <section style={{ padding: "28px 16px 20px" }}>
          <div style={{ maxWidth: "960px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "18px", alignItems: "center", textAlign: "center" }}>
            <div style={{ height: "6px", width: "100%", maxWidth: "620px", borderRadius: "999px", background: "#EBD9D6", overflow: "hidden" }}>
              <div style={{ height: "100%", width: "100%", background: "#4A111D", borderRadius: "999px" }}></div>
            </div>
            <p style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#2A1418" }}>
              Antes de agendar, mira este video
            </p>
            <h1 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "31px", lineHeight: "1.1", letterSpacing: "-0.6px", maxWidth: "820px" }}>
              {"Esta asesoría es para quienes están "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.1em", color: "#99182A" }}>
                listos para empezar.
              </em>
            </h1>
            {" "}
            <div id="video" style={{ width: "100%" }}><VideoConPortada src={urlVideoPublico(VIDEO_AGENTE.video)} portada={VIDEO_AGENTE.portada} titulo="video del agente antes de agendar" style={{ width: "100%", aspectRatio: "16 / 9", borderRadius: "18px", background: "#6A1E2D", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ position: "relative", zIndex: 1, pointerEvents: "none", boxShadow: "0 10px 30px rgba(42,20,24,0.3)", width: "60px", height: "60px", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#2A1418" aria-hidden="true">
                  <path d="M8 5l11 7-11 7z" />
                </svg>
              </div>
              {" "}
              <span style={{ zIndex: 1, pointerEvents: "none", background: "rgba(74,17,29,0.9)", padding: "6px 12px", borderRadius: "999px", position: "absolute", left: "20px", bottom: "18px", color: "#FBF6F4", fontSize: "14px" }}>
                Video del agente · 2 minutos
              </span>
              {" "}
            </VideoConPortada></div>
            {" "}
          </div>
        </section>
        <section style={{ padding: "12px 16px 36px" }}>
          <div style={{ maxWidth: "960px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
            <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px" }}>
                Esta reunión es para ti si:
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "16px", lineHeight: "1.45", color: "#5A4448" }}>
                {" "}
                <span style={{ display: "flex", gap: "10px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 20px" }}>
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  Puedes mostrar un estado de cuenta, tuyo o de un patrocinador.
                </span>
                {" "}
                <span style={{ display: "flex", gap: "10px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 20px" }}>
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  Tienes pasaporte vigente, o sabes que tendrás que sacarlo.
                </span>
                {" "}
                <span style={{ display: "flex", gap: "10px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 20px" }}>
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  Estás listo para iniciar tu proceso ahora.
                </span>
                {" "}
              </div>
            </div>
            <div style={{ background: "#F6E6E3", borderRadius: "20px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "22px" }}>
                Antes de agendar, ten en cuenta:
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "16px", lineHeight: "1.5", color: "#5A4448" }}>
                {" "}
                <span>
                  No es una llamada informativa. Es una guía para tus siguientes pasos.
                </span>
                {" "}
                <span>
                  Es gratis, y son 25 minutos de un agente reservados solo para ti.
                </span>
                {" "}
                <span>
                  Si no puedes asistir, avísanos para darle el espacio a otro estudiante.
                </span>
                {" "}
                <span>
                  Si aún no cumples los requisitos, te diremos con honestidad qué hacer primero.
                </span>
                {" "}
              </div>
            </div>
          </div>
          <p style={{ maxWidth: "960px", margin: "20px auto 0", fontSize: "15px", color: "#5A4448", textAlign: "center" }}>
            {"¿Tienes dudas generales del proceso? Encuentra todo en "}
            <a href={"/"}>
              nuestra página web
            </a>
            .
          </p>
        </section>
        <section id="agenda" style={{ padding: "0 12px 56px" }}>
          <div style={{ maxWidth: "960px", margin: "0 auto", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "24px 16px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "24px" }}>
            <div style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "14px" }}>
              <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "26px", lineHeight: "1.12", letterSpacing: "-0.4px" }}>
                Elige el día y la hora de tu asesoría
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px", color: "#5A4448" }}>
                {" "}
                <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  25 minutos
                </span>
                {" "}
                <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="6" width="13" height="12" rx="2" />
                    <path d="M16 10l5-3v10l-5-3" />
                  </svg>
                  Videollamada con un agente
                </span>
                {" "}
                <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="2" aria-hidden="true">
                    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
                  </svg>
                  Te confirmamos por WhatsApp
                </span>
                {" "}
              </div>
              <p style={{ fontSize: "13px", color: "#5A4448", paddingTop: "8px" }}>
                Aquí va el calendario de citas actual.
              </p>
            </div>
            <div style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "16px" }}>
              {v.notConfirmed && (<>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "6px" }}>
                    {(v.days || []).map((d: any, i10: number) => (<Fragment key={i10}>
                      <button type="button" onClick={d.pick} style={css(d.style)}>
                        <span style={{ fontSize: "13px" }}>
                          {d.dow}
                        </span>
                        <span style={{ fontSize: "20px", fontWeight: "600" }}>
                          {d.num}
                        </span>
                      </button>
                    </Fragment>))}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                    {(v.times || []).map((t: any, i10: number) => (<Fragment key={i10}>
                      <button type="button" onClick={t.pick} style={css(t.style)}>
                        {t.label}
                      </button>
                    </Fragment>))}
                  </div>
                  <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "15px", lineHeight: "1.5", color: "#5A4448", cursor: "pointer" }}>
                    <input type="checkbox" style={{ width: "20px", height: "20px", marginTop: "2px", accentColor: "#2A1418", flex: "0 0 20px" }} />
                    Confirmo que respondí con la verdad y que me tomaré esta asesoría en serio.
                  </label>
                  <button type="button" onClick={v.confirm} style={{ height: "56px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", fontFamily: "inherit", cursor: "pointer" }}>
                    Confirmar mi asesoría
                  </button>
                </div>
              </>)}
              {v.confirmed && (<>
                <div style={{ background: "#F6E6E3", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {" "}
                  <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "28px" }}>
                    ¡Tu asesoría está reservada!
                  </span>
                  {" "}
                  <span style={{ fontSize: "16px", color: "#5A4448" }}>
                    {v.slotText}
                  </span>
                  {" "}
                  <span style={{ fontSize: "15px", color: "#5A4448" }}>
                    Te confirmamos por WhatsApp en minutos. Ten a mano tu pasaporte y tu estado de cuenta.
                  </span>
                  {" "}
                </div>
              </>)}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
