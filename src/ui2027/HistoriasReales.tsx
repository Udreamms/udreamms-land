import { HISTORIAS } from "@/config/videos";
import VideoYouTube from "./VideoYouTube";

/*
 * Tarjetas de "Historias reales" (Home). Mismo estilo de las tarjetas del tablero,
 * pero armadas desde la lista HISTORIAS: cada una con su foto, su nombre y su video.
 * Escritorio: cuadrícula de 3 columnas (3 arriba, 3 abajo). Celular: carrusel deslizable.
 */

const Play = ({ tam }: { tam: number }) => (
  <div style={{ position: "relative", zIndex: 1, width: `${tam}px`, height: `${tam}px`, borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
    <svg width={tam / 2.9} height={tam / 2.9} viewBox="0 0 24 24" fill="#2A1418" aria-hidden="true">
      <path d="M8 5l11 7-11 7z" />
    </svg>
  </div>
);

export function HistoriasEscritorio() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "40px 28px" }}>
      {HISTORIAS.map((h) => (
        <div key={h.nombre} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ aspectRatio: "9 / 14", borderRadius: "22px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 40px rgba(20,8,11,0.35)" }}>
            {h.video ? <VideoYouTube id={h.video} foto={h.foto} titulo={`Historia de ${h.nombre}, estudiante de Udreamms`} /> : <img src={h.foto} alt={h.nombre} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
            {h.video && <Play tam={64} />}
            <span style={{ position: "absolute", top: "16px", left: "16px", background: "#FFFFFF", color: "#2A1418", fontSize: "12px", fontWeight: "600", padding: "6px 10px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "6px", pointerEvents: "none" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F8CCD7" }}></span>
              Visa aprobada
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {h.frase && (
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "22px", lineHeight: "1.25", color: "#FBF6F4" }}>{h.frase}</span>
            )}
            {h.frase ? <span style={{ fontSize: "14px", color: "#F1DFD1" }}>{h.detalle}</span> : <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "19px", fontWeight: "500", color: "#FBF6F4" }}>{h.nombre}</span><span style={{ fontSize: "14px", color: "#F1DFD1" }}>{h.detalle}</span></span>}
          </div>
        </div>
      ))}
    </div>
  );
}

export function HistoriasCelular() {
  return (
    <div style={{ display: "flex", gap: "16px", overflowX: "auto", paddingRight: "20px", scrollSnapType: "x mandatory" }}>
      {HISTORIAS.map((h) => (
        <div key={h.nombre} style={{ flex: "0 0 230px", display: "flex", flexDirection: "column", gap: "10px", scrollSnapAlign: "start" }}>
          <div style={{ aspectRatio: "9 / 14", borderRadius: "18px", background: "#6A1E2D", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {h.video ? <VideoYouTube id={h.video} foto={h.foto} titulo={`Historia de ${h.nombre}, estudiante de Udreamms`} /> : <img src={h.foto} alt={h.nombre} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
            <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#2A1418", fontSize: "11px", fontWeight: "600", padding: "5px 9px", borderRadius: "999px", pointerEvents: "none" }}>
              Visa aprobada
            </span>
            {h.video && <Play tam={54} />}
          </div>
          {h.frase && (
            <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "19px", lineHeight: "1.25", color: "#FBF6F4" }}>{h.frase}</span>
          )}
          {h.frase ? <span style={{ fontSize: "13px", color: "#F1DFD1", marginTop: "-6px" }}>{h.detalle}</span> : <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: "17px", fontWeight: "500", color: "#FBF6F4" }}>{h.nombre}</span><span style={{ fontSize: "13px", color: "#F1DFD1" }}>{h.detalle}</span></span>}
        </div>
      ))}
    </div>
  );
}
