"use client";

import { useEffect, useState } from "react";
import { useSesion } from "./Sesion";
import { seccionCompleta, seccionesDe } from "./ds160";

/**
 * Plan del estudiante según lo que tiene comprado en `users/{uid}` (campos purchased_*).
 * Los planes nuevos (Hazlo tú, Llegada) usarán purchased_plan_hazlo_tu y purchased_plan_llegada
 * cuando se conecten sus pagos; Esencial ya existe como purchased_plan_esencial.
 */
export function planDe(perfil: Record<string, any> | null): string {
  if (!perfil) return "";
  if (perfil.purchased_plan_llegada) return "Llegada";
  if (perfil.purchased_plan_esencial) return "Esencial";
  if (perfil.purchased_plan_hazlo_tu) return "Hazlo tú";
  if (perfil.purchased_libro_estudiante) return "Prepárate";
  return "";
}

type Resumen = { nombre: string; rol: string; avance: string };

/** Nombre y avance de cada persona del expediente familiar (para las fichas de arriba). */
export function useResumenPersonas(personas: string[]): Record<string, Resumen> {
  const { usuario, demo } = useSesion();
  const [res, setRes] = useState<Record<string, Resumen>>({});
  const clave = personas.join(",");
  useEffect(() => {
    if (demo || !usuario || personas.length < 2) return;
    let vivo = true;
    (async () => {
      const t = await usuario.getIdToken();
      const pares = await Promise.all(
        personas.map(async (p, i) => {
          try {
            const r = await fetch(`/api/portal/expediente?persona=${encodeURIComponent(p)}`, { headers: { Authorization: `Bearer ${t}` } });
            const fd = (await r.json()).expediente?.formData || {};
            const secs = seccionesDe(i === 0);
            const nombre = String(fd.nombres || "").trim().split(/\s+/)[0] || "";
            const rol = i === 0 ? "Titular" : fd.rol || "Familiar";
            return [p, { nombre, rol, avance: `${secs.filter((s) => seccionCompleta(s, fd)).length} de ${secs.length}` }] as const;
          } catch {
            return [p, { nombre: "", rol: i === 0 ? "Titular" : "Familiar", avance: "" }] as const;
          }
        }),
      );
      if (vivo) setRes(Object.fromEntries(pares));
    })();
    return () => { vivo = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario, demo, clave]);
  return res;
}
