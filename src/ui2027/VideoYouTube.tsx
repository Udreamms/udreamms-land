"use client";

import { useState } from "react";

/**
 * Ocupa el espacio de video del tablero: muestra la miniatura del video y, al tocar,
 * lo reproduce ahí mismo. Lo que el tablero pone encima (botón de play, etiquetas) se mantiene
 * hasta que empieza el video.
 */
export default function VideoYouTube({ id, desde = 0, titulo, foto }: { id: string; desde?: number; titulo: string; foto?: string }) {
  const [activo, setActivo] = useState(false);
  const cubre: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 };

  if (activo) {
    const params = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1" });
    if (desde) params.set("start", String(desde));
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
        title={titulo}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        style={{ ...cubre, zIndex: 3, background: "#000" }}
      />
    );
  }
  return (
    <>
      <img src={foto || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" style={{ ...cubre, objectFit: "cover" }} />
      <button
        type="button"
        aria-label={`Ver video: ${titulo}`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setActivo(true);
        }}
        style={{ ...cubre, zIndex: 2, background: "transparent", cursor: "pointer", padding: 0 }}
      />
    </>
  );
}
