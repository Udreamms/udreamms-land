"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

/** Espacio de video del tablero: muestra la portada con lo que el diseño pone encima y, al tocar, reproduce ahí mismo. */
export default function VideoConPortada({ src, portada, titulo, style, children }: { src: string; portada: string; titulo: string; style: CSSProperties; children: ReactNode }) {
  const [activo, setActivo] = useState(false);
  const cubre: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: "inherit" };
  return (
    <div style={{ ...style, overflow: "hidden" }}>
      {activo ? (
        <video src={src} poster={portada} controls autoPlay playsInline aria-label={titulo} style={{ ...cubre, objectFit: "contain", background: "#000" }} />
      ) : (
        <>
          <img src={portada} alt="" style={{ ...cubre, objectFit: "cover" }} />
          <button type="button" onClick={() => setActivo(true)} aria-label={`Ver ${titulo}`} style={{ ...cubre, zIndex: 2, background: "transparent", border: 0, cursor: "pointer", padding: 0 }} />
          {children}
        </>
      )}
    </div>
  );
}
