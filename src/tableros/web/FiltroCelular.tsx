"use client";

import { Fragment } from "react";
import { DCLogic, css, useDC } from "@/ui2027/dc";
import { enviarPaso } from "@/ui2027/embudo";
import "./FiltroCelular.css";

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) {
super(props);
this.state = { intro: true, step: 0, answers: {} };
}
renderVals() {
const Q = [
{ q: '¿Puedes mostrar un estado de cuenta bancario?', h: 'Es el requisito principal. Puede ser tuyo o de hasta 3 patrocinadores. El mínimo es de $10,000.', o: ['Sí, propio', 'Sí, de un patrocinador', 'Todavía no'], ok: ['Sí, propio', 'Sí, de un patrocinador'] },
{ q: '¿Tienes pasaporte vigente?', h: 'Si todavía no lo tienes, igual puedes agendar, pero tendrás que sacarlo.', o: ['Sí', 'Está en trámite', 'Todavía no'], ok: ['Sí', 'Está en trámite', 'Todavía no'] },
{ q: '¿Estudias o trabajas actualmente?', h: 'Es parte de lo que el cónsul revisa.', o: ['Estudio', 'Trabajo', 'Las dos', 'Ninguna por ahora'], ok: ['Estudio', 'Trabajo', 'Las dos', 'Ninguna por ahora'] },
{ q: '¿Cuándo quieres iniciar tu proceso?', h: 'La asesoría es para quienes quieren empezar pronto.', o: ['Ahora mismo', 'En los próximos 3 meses', 'Más adelante'], ok: ['Ahora mismo', 'En los próximos 3 meses', 'Más adelante'] }
];
const s = this.state;
const done = s.step >= Q.length;
const cur = Q[s.step];
const btn = (on) => 'display: flex; align-items: center; justify-content: space-between; width: 100%; min-height: 58px; padding: 0 18px; border-radius: 14px; font-size: 16px; font-weight: 500; font-family: inherit; text-align: left; cursor: pointer; color: #2A1418; ' + (on ? 'background: #F6E6E3; border: 1.5px solid #2A1418;' : 'background: #FFFFFF; border: 1.5px solid #EBD9D6;');
const pass = done && Q.every((q, i) => q.ok.includes(s.answers[i]));
return {
counter: done ? 'Listo' : 'Pregunta ' + (s.step + 1) + ' de ' + Q.length,
barStyle: 'height: 100%; border-radius: 999px; background: #4A111D; transition: width .3s; width: ' + (33 + Math.round((s.step / Q.length) * 34)) + '%',
showIntro: s.intro,
start: () => this.setState({ intro: false }),
passportWarn: s.answers[1] !== 'Sí',
showQuestion: !s.intro && !done,
showYes: done && pass,
showNo: done && !pass,
question: cur ? cur.q : '',
help: cur ? cur.h : '',
options: cur ? cur.o.map((label) => ({
label,
style: btn(s.answers[s.step] === label),
pick: () => { const a = Object.assign({}, s.answers); a[s.step] = label; this.setState({ answers: a, step: s.step + 1 }); if (s.step + 1 >= Q.length) { enviarPaso('filtro', { respuestas: a, resultado: Q.every((q, i) => q.ok.includes(a[i])) ? 'si' : 'no' }); } }
})) : [],
showBack: s.step > 0,
back: () => this.setState({ step: s.step - 1 }),
restart: () => this.setState({ step: 0, answers: {} })
};
}
}

export default function FiltroCelular() {
  const v: any = useDC(Logica);
  return (
    <div className="dc-FiltroCelular">
      <div style={{ width: "100%", minHeight: "760px", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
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
              Gratis · 25 min
            </span>
            {" "}
          </div>
        </header>
        <main style={{ flex: "1", padding: "28px 16px 56px" }}>
          <div style={{ maxWidth: "620px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: "600", color: "#2A1418" }}>
                <span>
                  Paso 2 de 3 · Confirma tu perfil
                </span>
                <span style={{ color: "#5A4448", fontWeight: "500" }}>
                  {v.counter}
                </span>
              </div>
              <div style={{ height: "6px", borderRadius: "999px", background: "#EBD9D6", overflow: "hidden" }}>
                <div style={css(v.barStyle)}></div>
              </div>
            </div>
            {v.showIntro && (<>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "24px 20px", display: "flex", flexDirection: "column", gap: "18px" }}>
                <h1 style={{ margin: "0", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "29px", lineHeight: "1.12", letterSpacing: "-0.5px" }}>
                  Antes de empezar, responde con sinceridad.
                </h1>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                  Esta asesoría no es una llamada informativa. Es para personas que ya cumplen los requisitos y quieren que un agente las guíe en sus siguientes pasos.
                </p>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                  Si hoy no los cumples, el agente te dirá lo mismo en la llamada. Por eso, responde con la verdad: así cuidamos tu tiempo y el de nuestro equipo.
                </p>
                <button type="button" onClick={v.start} style={{ height: "56px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", fontFamily: "inherit", cursor: "pointer" }}>
                  Entiendo, voy a responder con sinceridad
                </button>
              </div>
            </>)}
            {v.showQuestion && (<>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h1 style={{ margin: "0", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "29px", lineHeight: "1.12", letterSpacing: "-0.5px" }}>
                    {v.question}
                  </h1>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                    {v.help}
                  </p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {(v.options || []).map((opt: any, i9: number) => (<Fragment key={i9}>
                    <button type="button" onClick={opt.pick} style={css(opt.style)}>
                      {" "}
                      <span>
                        {opt.label}
                      </span>
                      {" "}
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    </button>
                  </Fragment>))}
                </div>
                {v.showBack && (<>
                  <button type="button" onClick={v.back} style={{ alignSelf: "flex-start", border: "none", background: "none", padding: "10px 0", color: "#5A4448", fontSize: "15px", fontWeight: "600", fontFamily: "inherit", cursor: "pointer" }}>
                    ← Atrás
                  </button>
                </>)}
              </div>
            </>)}
            {v.showYes && (<>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "24px 20px", display: "flex", flexDirection: "column", gap: "18px" }}>
                <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#F6E6E3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2A1418" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </div>
                <h1 style={{ margin: "0", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "29px", lineHeight: "1.12", letterSpacing: "-0.5px" }}>
                  Tu perfil cumple los requisitos.
                </h1>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55", color: "#5A4448" }}>
                  Último paso: mira un video corto de nuestro equipo antes de elegir el día de tu asesoría.
                </p>
                {v.passportWarn && (<>
                  <div style={{ background: "#F6E6E3", border: "1px solid #F8CCD7", borderRadius: "16px", padding: "16px 18px", fontSize: "15px", lineHeight: "1.55", color: "#4A111D" }}>
                    <span style={{ fontWeight: "600" }}>
                      Importante:
                    </span>
                    {" puedes agendar, pero el pasaporte es un documento esencial. Tendrás que sacarlo para poder aplicar a la escuela y pedir tu cita en la embajada."}
                  </div>
                </>)}
                {" "}
                <a href={"/reunion"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "56px", borderRadius: "999px", background: "#4A111D", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
                  Ver el video y agendar
                </a>
                {" "}
              </div>
            </>)}
            {v.showNo && (<>
              <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", padding: "24px 20px", display: "flex", flexDirection: "column", gap: "18px" }}>
                <h1 style={{ margin: "0", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "29px", lineHeight: "1.12", letterSpacing: "-0.5px" }}>
                  Estás más cerca de lo que crees.
                </h1>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.55", color: "#5A4448" }}>
                  La asesoría con un agente es para quienes ya pueden mostrar un estado de cuenta bancario, propio o de un patrocinador. Mientras lo reúnes, avanza con esto:
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {" "}
                  <a href={"/visa#ingles"} style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "18px 20px", borderRadius: "16px", background: "#F6E6E3", color: "#2A1418", textDecoration: "none" }}>
                    <span style={{ fontWeight: "600", fontSize: "17px" }}>
                      Aprende inglés online desde ya
                    </span>
                    <span style={{ fontSize: "15px", color: "#5A4448" }}>
                      Con nuestra escuela aliada en Nueva York. Llegarás a Estados Unidos con ventaja.
                    </span>
                  </a>
                  {" "}
                  <a href={"/#referidos"} style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "18px 20px", borderRadius: "16px", border: "1.5px solid #EBD9D6", color: "#2A1418", textDecoration: "none" }}>
                    <span style={{ fontWeight: "600", fontSize: "17px" }}>
                      Gana $50 por cada amigo que refieras
                    </span>
                    <span style={{ fontSize: "15px", color: "#5A4448" }}>
                      Junta para tu proceso mientras ayudas a otros a empezar el suyo.
                    </span>
                  </a>
                  {" "}
                  <a href={"/libro"} style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "18px 20px", borderRadius: "16px", border: "1.5px solid #EBD9D6", color: "#2A1418", textDecoration: "none" }}>
                    <span style={{ fontWeight: "600", fontSize: "17px" }}>
                      Conoce todo el proceso en el libro digital
                    </span>
                    <span style={{ fontSize: "15px", color: "#5A4448" }}>
                      $9.99. Todo el proceso paso a paso, con los enlaces oficiales de cada trámite.
                    </span>
                  </a>
                  {" "}
                </div>
                <p style={{ margin: "0", fontSize: "14px", color: "#5A4448" }}>
                  Cuando tengas tus documentos, vuelve y agenda tu asesoría.
                </p>
                <button type="button" onClick={v.restart} style={{ alignSelf: "flex-start", border: "none", background: "none", padding: "6px 0", color: "#5A4448", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", cursor: "pointer" }}>
                  Cambiar mis respuestas
                </button>
              </div>
            </>)}
          </div>
        </main>
      </div>
    </div>
  );
}
