"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useSesion } from "./Sesion";

/** Botón "Descargar PDF": el PDF ya no es público, se pide con la sesión del estudiante. */
export default function DescargarLibro({ style, children, archivo = "libro" }: { style: CSSProperties; children: ReactNode; archivo?: "libro" | "plan" }) {
  const { usuario } = useSesion();
  const [ocupado, setOcupado] = useState(false);
  async function descargar() {
    if (ocupado) return;
    setOcupado(true);
    try {
      const headers: Record<string, string> = {};
      if (usuario) headers.Authorization = `Bearer ${await usuario.getIdToken()}`;
      const r = await fetch(`/api/portal/libro-pdf${archivo === "plan" ? "?archivo=plan" : ""}`, { headers });
      if (!r.ok) throw new Error(String(r.status));
      const url = URL.createObjectURL(await r.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = archivo === "plan" ? "Udreamms-plan-30-dias-imprimible.pdf" : "Udreamms-libro-visa-de-estudiante.pdf";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      alert("No pudimos descargar el libro. Intenta de nuevo en un momento.");
    } finally {
      setOcupado(false);
    }
  }
  // El enlace "Descargar mi plan de 30 días" del PDF abre /portal/libro?descargar=plan: descarga sola al entrar.
  const hecho = useRef(false);
  useEffect(() => {
    if (hecho.current || !usuario && process.env.NEXT_PUBLIC_PORTAL_DEMO !== "1") return;
    if (new URLSearchParams(window.location.search).get("descargar") === archivo) {
      hecho.current = true;
      descargar();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario, archivo]);
  return (
    <button type="button" onClick={descargar} disabled={ocupado} style={{ ...style, border: "none", cursor: "pointer", opacity: ocupado ? 0.7 : 1 }}>
      {children}
    </button>
  );
}
