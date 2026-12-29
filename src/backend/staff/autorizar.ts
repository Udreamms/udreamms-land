import type { NextRequest } from "next/server";
import { timingSafeEqual } from "crypto";

/**
 * Llave del equipo, revisada en el servidor (no en el navegador).
 * El panel la manda en la cabecera "x-staff-clave". Se configura en Vercel como STAFF_CLAVE.
 * Sin STAFF_CLAVE las rutas nuevas del equipo quedan cerradas.
 */
export function esEquipo(req: NextRequest): boolean {
  const esperada = process.env.STAFF_CLAVE || "";
  const recibida = req.headers.get("x-staff-clave") || "";
  if (!esperada || !recibida) return false;
  const a = Buffer.from(esperada);
  const b = Buffer.from(recibida);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Nombre de quien hizo el cambio (lo manda el panel), solo para el historial. */
export function quienDe(req: NextRequest): string {
  return (req.headers.get("x-staff-nombre") || "Equipo").slice(0, 60);
}
