"use client";

import { INTERRUPTORES } from "@/config/interruptores";
import { useSesion } from "./Sesion";
import { tieneVidaInicio } from "./accesoPlan";
import { Felicidades, useMarcarVisa } from "./VisaAprobada";

/** Tarjeta de Inicio: "¡Me aprobaron la visa!" abre gratis el comienzo de Vida de estudiante. */
export default function BotonVisaAprobada() {
  const { perfil, demo } = useSesion();
  const visa = useMarcarVisa();
  if (visa.estado === "listo") return <Felicidades alCerrar={visa.cerrar} />;
  if (!INTERRUPTORES.vida || (!demo && (perfil === null || tieneVidaInicio(perfil)))) return null;
  return (
    <section style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 24px", background: "#F8CCD7", borderRadius: "24px", padding: "22px 26px", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "4px" }}>
        <strong style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: 500, fontSize: "22px", lineHeight: 1.2 }}>¡Me aprobaron la visa!</strong>
        <span style={{ fontSize: "15px", lineHeight: 1.5, color: "#5A4448" }}>Cuéntanos y abre gratis el comienzo de Vida de estudiante.</span>
        {visa.estado === "error" && <span style={{ fontSize: "14px", color: "#A0182F" }}>No pudimos completar esto. Inténtalo de nuevo.</span>}
      </div>
      <button type="button" onClick={visa.marcar} disabled={visa.estado === "enviando"} style={{ height: "50px", padding: "0 26px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "15px", fontWeight: 600, fontFamily: "inherit", cursor: "pointer", opacity: visa.estado === "enviando" ? 0.7 : 1 }}>
        ¡Me aprobaron la visa!
      </button>
    </section>
  );
}
