"use client";

/** Ayudas del embudo de asesoría gratis (Evaluación → Filtro → Reunión). */

const CLAVE_SESION = "udreamms_evaluacion_sesion";
const CLAVE_UTM = "udreamms_evaluacion_utm";

export function sesionEmbudo(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem(CLAVE_SESION);
  if (!id) {
    id = (crypto.randomUUID?.() || Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/[^A-Za-z0-9_-]/g, "");
    localStorage.setItem(CLAVE_SESION, id);
  }
  return id;
}

/** Guarda los parámetros de campaña de la primera visita (utm, fbclid, ref...). */
export function guardarOrigen() {
  if (typeof window === "undefined") return;
  const p = new URLSearchParams(window.location.search);
  const datos: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid", "ref"]) {
    const v = p.get(k);
    if (v) datos[k] = v;
  }
  if (document.referrer && !document.referrer.startsWith(window.location.origin)) datos.referrer = document.referrer;
  if (Object.keys(datos).length && !sessionStorage.getItem(CLAVE_UTM)) {
    sessionStorage.setItem(CLAVE_UTM, JSON.stringify(datos));
  }
}

function origen(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE_UTM) || "{}");
  } catch {
    return {};
  }
}

export async function enviarPaso(paso: "contacto" | "filtro" | "agenda", datos: Record<string, unknown>) {
  try {
    const res = await fetch("/api/evaluacion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: sesionEmbudo(), paso, utm: origen(), ...datos }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
