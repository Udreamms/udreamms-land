"use client";

import { useRef, useState } from "react";
import type { Documento, InfoDoc } from "./expediente";

/*
 * Piezas de "Mi proceso" que cambian según los datos del estudiante.
 * Cada variante copia el marcado del tablero Mi-proceso / Mi-proceso-familia / Mi-proceso-maria.
 */

const INTER = "Inter, Helvetica, sans-serif";
const boton = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", flex: "1 1 0", fontFamily: INTER, fontSize: "13px", fontWeight: "600", padding: "9px 10px", borderRadius: "999px", cursor: "pointer" } as const;
const botonClaro = { ...boton, border: "1.5px solid #EBD9D6", color: "#2A1418", background: "transparent" };
const botonOscuro = { ...boton, border: "none", background: "#4A111D", color: "#FBF6F4" };

const IconoVer = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const IconoClip = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
  </svg>
);

function Dibujo({ tipo }: { tipo: Documento["dibujo"] }) {
  if (tipo === "pasaporte")
    return (
      <svg viewBox="0 0 120 90" aria-hidden="true" style={{ width: "96px", height: "72px" }}>
        <rect x="18" y="14" width="84" height="62" rx="6" fill="#FFFFFF" stroke="#E9CFD3" />
        <rect x="26" y="24" width="24" height="30" rx="3" fill="#E9CFD3" />
        <rect x="58" y="26" width="34" height="4" rx="2" fill="#C79AA2" />
        <rect x="58" y="36" width="28" height="3" rx="1.5" fill="#EBD9D6" />
        <rect x="58" y="44" width="30" height="3" rx="1.5" fill="#EBD9D6" />
        <rect x="26" y="62" width="66" height="3" rx="1.5" fill="#EBD9D6" />
      </svg>
    );
  if (tipo === "foto")
    return (
      <svg viewBox="0 0 120 90" aria-hidden="true" style={{ width: "96px", height: "72px" }}>
        <rect x="35" y="8" width="50" height="74" rx="4" fill="#FFFFFF" stroke="#E9CFD3" />
        <circle cx="60" cy="38" r="12" fill="#C79AA2" />
        <path d="M40 78c2-14 11-20 20-20s18 6 20 20z" fill="#C79AA2" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" style={{ width: "96px", height: "72px" }}>
      <rect x="30" y="6" width="60" height="78" rx="4" fill="#FFFFFF" stroke="#E9CFD3" />
      <rect x="38" y="16" width="30" height="4" rx="2" fill="#C79AA2" />
      <rect x="38" y="28" width="44" height="3" rx="1.5" fill="#EBD9D6" />
      <rect x="38" y="36" width="44" height="3" rx="1.5" fill="#EBD9D6" />
      <rect x="38" y="44" width="36" height="3" rx="1.5" fill="#EBD9D6" />
      <rect x="38" y="56" width="44" height="3" rx="1.5" fill="#EBD9D6" />
      <rect x="38" y="64" width="28" height="3" rx="1.5" fill="#EBD9D6" />
    </svg>
  );
}

const ESTILO_ESTADO: Record<string, { texto: string; estilo: React.CSSProperties }> = {
  aprobado: { texto: "✓ Aprobado", estilo: { background: "#4A111D", color: "#FBF6F4" } },
  revision: { texto: "En revisión", estilo: { background: "#F8CCD7", color: "#4A111D" } },
  corregir: { texto: "Corregir", estilo: { background: "#99182A", color: "#FBF6F4" } },
  falta: { texto: "Falta subir", estilo: { background: "#FFFFFF", color: "#99182A", border: "1.5px solid #99182A" } },
};

export function TarjetaDocumento({ doc, info, subir }: { doc: Documento; info: InfoDoc; subir: (f: File) => Promise<string | null> }) {
  const entrada = useRef<HTMLInputElement>(null);
  const [subiendo, setSubiendo] = useState(false);
  const [error, setError] = useState("");
  const abrir = () => entrada.current?.click();
  const alElegir = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setSubiendo(true);
    setError("");
    const err = await subir(f);
    setSubiendo(false);
    if (err) setError(err);
  };
  const e = info.estado;
  const tiene = e !== "falta";
  const est = ESTILO_ESTADO[e];

  return (
    <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "12px 12px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
      <input ref={entrada} type="file" accept="application/pdf,image/*" hidden onChange={alElegir} />
      {tiene ? (
        <div style={{ height: "124px", borderRadius: "14px", background: "#FBF6F4", border: e === "corregir" ? "2px solid #99182A" : "1px solid #EBD9D6", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Dibujo tipo={doc.dibujo} />
        </div>
      ) : (
        <button type="button" onClick={abrir} style={{ height: "124px", border: "2px dashed #E9CFD3", borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", background: "#FFFFFF", cursor: "pointer" }}>
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "26px", height: "26px" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 16V4M7 9l5-5 5 5" />
            <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
          </svg>
          <span style={{ fontFamily: INTER, fontSize: "14px", fontWeight: "600", color: "#99182A" }}>{subiendo ? "Subiendo…" : "Subir archivo"}</span>
        </button>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "0 4px" }}>
        <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>{doc.nombre}</span>
        <span style={{ alignSelf: "flex-start", fontFamily: INTER, fontSize: "12px", fontWeight: "600", borderRadius: "999px", padding: "5px 10px", ...est.estilo }}>
          {subiendo && tiene ? "Subiendo…" : est.texto}
        </span>
        {e === "corregir" && info.nota && (
          <span style={{ fontFamily: INTER, fontSize: "13px", color: "#99182A", lineHeight: "1.4" }}>{info.nota}</span>
        )}
        {error && <span role="alert" style={{ fontFamily: INTER, fontSize: "13px", color: "#99182A", lineHeight: "1.4" }}>{error}</span>}
      </div>
      <div style={{ display: "flex", gap: "8px", padding: "0 4px", marginTop: "auto" }}>
        {tiene ? (
          <>
            <a href={info.url} target="_blank" rel="noopener noreferrer" style={botonClaro}>
              <IconoVer />
              Ver
            </a>
            <button type="button" onClick={abrir} style={e === "corregir" ? botonOscuro : botonClaro}>
              <IconoClip />
              {e === "corregir" ? "Adjuntar de nuevo" : "Cambiar"}
            </button>
          </>
        ) : (
          <button type="button" onClick={abrir} style={botonOscuro}>
            <IconoClip />
            Adjuntar
          </button>
        )}
      </div>
    </div>
  );
}

export type EstadoSeccion = "completa" | "actual" | "pendiente";

/** Encabezado de una sección del DS-160 (las tres variantes del tablero). */
export function EncabezadoSeccion({ titulo, estado, alAbrir }: { titulo: string; estado: EstadoSeccion; alAbrir: (e: React.MouseEvent) => void }) {
  if (estado === "completa")
    return (
      <summary onClick={alAbrir} style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#2A1418" }}>
        <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5 9-10" />
          </svg>
        </span>
        <span style={{ flex: "1" }}>{titulo}</span>
        <span style={{ fontFamily: INTER, fontSize: "13px", color: "#5A4448" }}>Completa · Editar</span>
      </summary>
    );
  if (estado === "actual")
    return (
      <summary onClick={alAbrir} style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "600", color: "#2A1418" }}>
        <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#F8CCD7", border: "2px solid #4A111D", boxSizing: "border-box", flex: "none" }}></span>
        <span style={{ flex: "1" }}>{titulo}</span>
        <span style={{ fontFamily: INTER, fontSize: "13px", fontWeight: "600", color: "#99182A" }}>Seguir aquí</span>
      </summary>
    );
  return (
    <summary onClick={alAbrir} style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", fontWeight: "500", color: "#5A4448" }}>
      <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "2px solid #E9CFD3", boxSizing: "border-box", flex: "none" }}></span>
      <span style={{ flex: "1" }}>{titulo}</span>
      <span style={{ fontFamily: INTER, fontSize: "13px", color: "#8A7276" }}>Pendiente · Abrir</span>
    </summary>
  );
}

/** Sección que no llenan los acompañantes (tablero Mi-proceso-maria). */
export function SeccionNoAplica({ titulo }: { titulo: string }) {
  return (
    <div style={{ borderTop: "1px solid #EBD9D6", display: "flex", alignItems: "center", gap: "14px", padding: "18px 24px", fontSize: "17px", color: "#8A7276" }}>
      <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#F6E6E3", flex: "none" }}></span>
      <span style={{ flex: "1" }}>{titulo}</span>
      <span style={{ fontFamily: INTER, fontSize: "13px" }}>No aplica para acompañantes</span>
    </div>
  );
}

const FONDOS_FICHA = ["#4A111D", "#F8CCD7", "#F6E6E3"];

/** Ficha de una persona del expediente familiar (tablero Mi-proceso-familia). */
export function FichaPersona({ i, nombre, rol, avance, activa, alElegir }: { i: number; nombre: string; rol: string; avance: string; activa: boolean; alElegir: () => void }) {
  const fondo = FONDOS_FICHA[Math.min(i, 2)];
  return (
    <button type="button" onClick={alElegir} aria-pressed={activa} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "7px 18px 7px 7px", borderRadius: "999px", background: activa ? "#FFFFFF" : "transparent", border: activa ? "1.5px solid #4A111D" : "1.5px solid #EBD9D6", cursor: "pointer", fontFamily: "inherit", color: "#2A1418", textAlign: "left" }}>
      <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: fondo, color: i === 0 ? "#FBF6F4" : "#4A111D", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "500", fontSize: "12px" }}>
        {(nombre.charAt(0) || "?").toUpperCase()}
      </span>
      <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.15" }}>
        <span style={{ fontSize: "15px", fontWeight: activa ? "600" : "500" }}>{nombre}</span>
        <span style={{ fontFamily: INTER, fontSize: "12px", color: "#5A4448" }}>{rol} · {avance}</span>
      </span>
    </button>
  );
}
