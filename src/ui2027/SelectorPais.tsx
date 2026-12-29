"use client";

import { useEffect, useRef, useState } from "react";

export type Pais = { iso: string; nombre: string; codigo: string };

/** Países del campo WhatsApp: primero los de donde más llegan estudiantes, luego el resto por nombre. */
export const PAISES: Pais[] = [
  { iso: "co", nombre: "Colombia", codigo: "+57" },
  { iso: "us", nombre: "Estados Unidos", codigo: "+1" },
  { iso: "mx", nombre: "México", codigo: "+52" },
  { iso: "pe", nombre: "Perú", codigo: "+51" },
  { iso: "ec", nombre: "Ecuador", codigo: "+593" },
  { iso: "ve", nombre: "Venezuela", codigo: "+58" },
  { iso: "bo", nombre: "Bolivia", codigo: "+591" },
  { iso: "pa", nombre: "Panamá", codigo: "+507" },
  { iso: "ar", nombre: "Argentina", codigo: "+54" },
  { iso: "cl", nombre: "Chile", codigo: "+56" },
  { iso: "au", nombre: "Australia", codigo: "+61" },
  { iso: "de", nombre: "Alemania", codigo: "+49" },
  { iso: "br", nombre: "Brasil", codigo: "+55" },
  { iso: "ca", nombre: "Canadá", codigo: "+1" },
  { iso: "cr", nombre: "Costa Rica", codigo: "+506" },
  { iso: "cu", nombre: "Cuba", codigo: "+53" },
  { iso: "sv", nombre: "El Salvador", codigo: "+503" },
  { iso: "es", nombre: "España", codigo: "+34" },
  { iso: "fr", nombre: "Francia", codigo: "+33" },
  { iso: "gt", nombre: "Guatemala", codigo: "+502" },
  { iso: "hn", nombre: "Honduras", codigo: "+504" },
  { iso: "it", nombre: "Italia", codigo: "+39" },
  { iso: "ni", nombre: "Nicaragua", codigo: "+505" },
  { iso: "nl", nombre: "Países Bajos", codigo: "+31" },
  { iso: "py", nombre: "Paraguay", codigo: "+595" },
  { iso: "pt", nombre: "Portugal", codigo: "+351" },
  { iso: "pr", nombre: "Puerto Rico", codigo: "+1" },
  { iso: "gb", nombre: "Reino Unido", codigo: "+44" },
  { iso: "do", nombre: "República Dominicana", codigo: "+1" },
  { iso: "ch", nombre: "Suiza", codigo: "+41" },
  { iso: "uy", nombre: "Uruguay", codigo: "+598" },
];

const Bandera = ({ iso }: { iso: string }) => (
  <img src={`/medios/banderas/${iso}.svg`} alt="" width={22} height={16} loading="lazy" style={{ width: "22px", height: "16px", objectFit: "cover", borderRadius: "3px", flex: "none", boxShadow: "0 0 0 1px rgba(42,20,24,0.08)" }} />
);

/** Reemplaza el select del tablero: misma caja, ahora con la bandera de cada país. */
export default function SelectorPais({ valor, onCambio }: { valor: Pais; onCambio: (p: Pais) => void }) {
  const [abierto, setAbierto] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: MouseEvent) => !caja.current?.contains(e.target as Node) && setAbierto(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("mousedown", cerrar);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", cerrar);
      document.removeEventListener("keydown", esc);
    };
  }, [abierto]);
  return (
    <div ref={caja} style={{ position: "relative", flex: "none" }}>
      <button
        type="button"
        aria-label={`País: ${valor.nombre} ${valor.codigo}`}
        aria-haspopup="listbox"
        aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}
        style={{ height: "50px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 10px", fontSize: "15px", fontFamily: "inherit", color: "#2A1418", background: "#FFFFFF", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}
      >
        <Bandera iso={valor.iso} />
        <span>{valor.codigo}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6B5459" strokeWidth="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {abierto && (
        <ul role="listbox" aria-label="País" style={{ position: "absolute", zIndex: 30, top: "56px", left: 0, width: "260px", maxHeight: "300px", overflowY: "auto", margin: 0, padding: "6px", listStyle: "none", background: "#FFFFFF", border: "1.5px solid #EBD9D6", borderRadius: "14px", boxShadow: "0 18px 40px rgba(42,20,24,0.16)" }}>
          {PAISES.map((p) => (
            <li key={p.iso} role="option" aria-selected={p.iso === valor.iso}>
              <button
                type="button"
                onClick={() => { onCambio(p); setAbierto(false); }}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "10px", border: "none", borderRadius: "10px", background: p.iso === valor.iso ? "#F6E6E3" : "transparent", fontFamily: "inherit", fontSize: "15px", fontWeight: "500", color: "#2A1418", cursor: "pointer", textAlign: "left" }}
              >
                <Bandera iso={p.iso} />
                <span style={{ flex: 1 }}>{p.nombre}</span>
                <span style={{ color: "#6B5459" }}>{p.codigo}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
