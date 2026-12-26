"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { useSesion } from "./Sesion";

/** Botón "Descargar PDF": el PDF ya no es público, se pide con la sesión del estudiante. */
export default function DescargarLibro({ style, children }: { style: CSSProperties; children: ReactNode }) {
  const { usuario } = useSesion();
  const [ocupado, setOcupado] = useState(false);
  async function descargar() {
    if (ocupado) return;
    setOcupado(true);
    try {
      const headers: Record<string, string> = {};
      if (usuario) headers.Authorization = `Bearer ${await usuario.getIdToken()}`;
      const r = await fetch("/api/portal/libro-pdf", { headers });
      if (!r.ok) throw new Error(String(r.status));
      const url = URL.createObjectURL(await r.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = "Udreamms-libro-visa-de-estudiante.pdf";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      alert("No pudimos descargar el libro. Intenta de nuevo en un momento.");
    } finally {
      setOcupado(false);
    }
  }
  return (
    <button type="button" onClick={descargar} disabled={ocupado} style={{ ...style, border: "none", cursor: "pointer", opacity: ocupado ? 0.7 : 1 }}>
      {children}
    </button>
  );
}
