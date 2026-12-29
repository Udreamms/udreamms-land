"use client";

import { useState } from "react";

const WHATSAPP = "https://wa.me/13854162224?text=" + encodeURIComponent("Hola, me negaron la visa y quiero hablar con mi agente.");

const REVISAR = [
  "Entiende el motivo. La hoja que te dieron en la embajada dice la sección de la ley; casi siempre es la 214(b).",
  "Revisa tus lazos con tu país: estudios, trabajo, familia y bienes.",
  "Ordena tu estado de cuenta y los documentos de tus patrocinadores.",
  "Practica tus respuestas: por qué esa escuela, cómo la pagas y qué harás al volver.",
  "Vuelve a aplicar cuando algo haya cambiado de verdad. Ir con lo mismo suele dar el mismo resultado.",
];

/** Mi proceso cuando el equipo marca la visa como negada: mensaje amable y los dos caminos. */
export default function VisaNegada() {
  const [verLista, setVerLista] = useState(false);
  const tarjeta = { flex: "1 1 280px", display: "flex", flexDirection: "column" as const, gap: "10px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px", boxSizing: "border-box" as const };
  const boton = { alignSelf: "flex-start", height: "48px", padding: "0 24px", borderRadius: "999px", fontSize: "15px", fontWeight: 600, fontFamily: "inherit", display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none", cursor: "pointer" };
  return (
    <section aria-labelledby="visa-negada-titulo" style={{ display: "flex", flexDirection: "column", gap: "18px", background: "#F6E6E3", borderRadius: "24px", padding: "28px", fontFamily: "Inter, system-ui, sans-serif", color: "#2A1418" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "640px" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", color: "#99182A" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }} />
          TU ENTREVISTA
        </span>
        <h2 id="visa-negada-titulo" style={{ margin: 0, fontFamily: "Jost, Helvetica, sans-serif", fontWeight: 500, fontSize: "30px", lineHeight: 1.15 }}>
          Esta vez la visa fue <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", color: "#99182A" }}>negada</em>
        </h2>
        <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.55, color: "#5A4448" }}>
          Sabemos que no es la noticia que esperabas. Una negación no cierra el camino: entender qué pasó es el primer paso, y aquí seguimos contigo.
        </p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        <div style={tarjeta}>
          <strong style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: 500, fontSize: "20px" }}>Hablar con mi agente</strong>
          <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.55, color: "#5A4448" }}>Analizamos contigo el rechazo y te damos 2 simulaciones extra.</p>
          <a href={WHATSAPP} target="_blank" rel="noopener" style={{ ...boton, marginTop: "auto", background: "#4A111D", color: "#FBF6F4" }}>Hablar con mi agente</a>
        </div>
        <div style={tarjeta}>
          <strong style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: 500, fontSize: "20px" }}>Volver a intentarlo</strong>
          <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.55, color: "#5A4448" }}>Lo que conviene revisar antes de aplicar otra vez.</p>
          {verLista && (
            <ol style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: 1.5 }}>
              {REVISAR.map((r) => <li key={r}>{r}</li>)}
            </ol>
          )}
          <button type="button" onClick={() => setVerLista((v) => !v)} aria-expanded={verLista} style={{ ...boton, marginTop: "auto", background: "transparent", color: "#4A111D", border: "1.5px solid #4A111D" }}>
            {verLista ? "Ocultar" : "Ver qué revisar"}
          </button>
        </div>
      </div>
      <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.5, color: "#8A7276" }}>No prometemos la visa: la decide el cónsul. Lo que sí hacemos es prepararte para tu mejor oportunidad.</p>
    </section>
  );
}
