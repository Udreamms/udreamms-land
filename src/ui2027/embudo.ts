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
  // El código de quien recomienda (?ref=) se recuerda 60 días en este navegador.
  if (datos.ref && /^[A-Za-z0-9_-]{2,40}$/.test(datos.ref)) {
    localStorage.setItem(CLAVE_REF, JSON.stringify({ codigo: datos.ref.toUpperCase(), hasta: Date.now() + 60 * 864e5 }));
  }
  if (Object.keys(datos).length && !sessionStorage.getItem(CLAVE_UTM)) {
    sessionStorage.setItem(CLAVE_UTM, JSON.stringify(datos));
  }
}

const CLAVE_REF = "udreamms_ref";

/** Código de quien recomendó a esta persona, si llegó con ?ref= en los últimos 60 días. */
export function codigoReferido(): string {
  try {
    const r = JSON.parse(localStorage.getItem(CLAVE_REF) || "null");
    return r && r.hasta > Date.now() ? String(r.codigo) : "";
  } catch {
    return "";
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
