"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSesion } from "./Sesion";
import { camposCompatibles } from "./ds160";

/**
 * Expediente del estudiante (Mi proceso): datos del DS-160 y documentos.
 * Lee y guarda con /api/portal/expediente (mismo documento solicitudes_visas que ve el equipo en /staff).
 * Los archivos se suben directo a Firebase Storage en uploads/<uid>/ y luego se anotan en el expediente.
 */

export type EstadoDoc = "falta" | "revision" | "aprobado" | "corregir";

export type Documento = {
  clave: string;
  nombre: string;
  /** Cómo se dice en "Corrige tu …". */
  enFrase: string;
  dibujo: "documento" | "pasaporte" | "foto";
};

export const DOCUMENTOS: Documento[] = [
  { clave: "i20Doc", nombre: "Formulario I-20", enFrase: "formulario I-20", dibujo: "documento" },
  { clave: "acceptanceLetterDoc", nombre: "Carta de aceptación", enFrase: "carta de aceptación", dibujo: "documento" },
  { clave: "passportDoc", nombre: "Pasaporte", enFrase: "pasaporte", dibujo: "pasaporte" },
  { clave: "sevisDoc", nombre: "Pago SEVIS (I-901)", enFrase: "pago SEVIS", dibujo: "documento" },
  { clave: "ds160Doc", nombre: "Confirmación DS-160", enFrase: "confirmación DS-160", dibujo: "documento" },
  { clave: "embassyAppointmentDoc", nombre: "Cita en la embajada", enFrase: "cita en la embajada", dibujo: "documento" },
  { clave: "bankStatementDoc", nombre: "Estado de cuenta bancario", enFrase: "estado de cuenta", dibujo: "documento" },
  { clave: "photoUrl", nombre: "Foto 5 x 5 cm", enFrase: "foto", dibujo: "foto" },
  { clave: "affidavitDoc", nombre: "Affidavit of Support", enFrase: "affidavit of support", dibujo: "documento" },
];

export type InfoDoc = { estado: EstadoDoc; url?: string; nota?: string };

/** Estado de un documento. El equipo puede marcar `estado: "aprobado" | "corregir"` y `nota` en el expediente. */
export function infoDoc(exp: any, clave: string): InfoDoc {
  if (!exp) return { estado: "falta" };
  if (clave === "photoUrl") {
    const url = typeof exp.photoUrl === "string" && exp.photoUrl ? exp.photoUrl : undefined;
    if (!url) return { estado: "falta" };
    const e = exp.photoEstado;
    return { estado: e === "aprobado" || e === "corregir" ? e : "revision", url, nota: exp.photoNota };
  }
  const d = exp[clave];
  const url = d?.url || (d?.dataUrl && !String(d.dataUrl).includes("[truncated") ? d.dataUrl : undefined);
  if (!d || !url) return { estado: "falta" };
  const e = d.estado;
  return { estado: e === "aprobado" || e === "corregir" ? e : "revision", url, nota: d.nota };
}

/** Pasos del proceso (los mismos 9 del panel del equipo). */
export const PASOS: { id: string; nombre: string }[] = [
  { id: "nuevos", nombre: "Registro" },
  { id: "aplicacion_escuela", nombre: "Solicitud de admisión" },
  { id: "i20_entregado", nombre: "I-20 recibido" },
  { id: "ds160", nombre: "Preparación de documentos" },
  { id: "sevis", nombre: "Pago SEVIS" },
  { id: "comprar_cita", nombre: "Cita en la embajada" },
  { id: "simulacro_entrevista", nombre: "Simulacro de entrevista" },
  { id: "entrevista", nombre: "Entrevista" },
  { id: "aprobados", nombre: "Visa aprobada" },
];

export function pasoActual(exp: any): number {
  const s = exp?.status;
  if (s === "negados") return 8;
  const i = PASOS.findIndex((p) => p.id === s);
  return i >= 0 ? i + 1 : 1;
}

async function token(usuario: any): Promise<string> {
  return usuario ? usuario.getIdToken() : "";
}

export function useExpediente() {
  const { usuario, demo } = useSesion();
  const [persona, setPersona] = useState("1");
  const [personas, setPersonas] = useState<string[]>(["1"]);
  const [expediente, setExpediente] = useState<any>(null);
  const [datos, setDatos] = useState<Record<string, string>>({});
  const [cargado, setCargado] = useState(false);
  const [guardando, setGuardando] = useState<"" | "guardando" | "guardado" | "error">("");
  const pendientes = useRef<Record<string, string>>({});
  const reloj = useRef<ReturnType<typeof setTimeout> | null>(null);
  const datosRef = useRef<Record<string, string>>({});
  datosRef.current = datos;

  useEffect(() => {
    let vivo = true;
    setCargado(false);
    pendientes.current = {};
    (async () => {
      if (demo || !usuario) {
        const local = JSON.parse(localStorage.getItem(`udreamms_demo_exp_${persona}`) || "{}");
        if (vivo) { setExpediente(null); setDatos(local); setCargado(true); }
        return;
      }
      try {
        const r = await fetch(`/api/portal/expediente?persona=${encodeURIComponent(persona)}`, {
          headers: { Authorization: `Bearer ${await token(usuario)}` },
        });
        const j = await r.json();
        if (!vivo) return;
        setExpediente(j.expediente || null);
        setDatos({ ...(j.expediente?.formData || {}) });
        if (Array.isArray(j.personas)) setPersonas((p) => Array.from(new Set([...j.personas, ...p])));
      } catch {
        /* sin conexión: se queda vacío y se reintenta al guardar */
      }
      if (vivo) setCargado(true);
    })();
    return () => { vivo = false; };
  }, [usuario, demo, persona]);

  const enviar = useCallback(async () => {
    if (!Object.keys(pendientes.current).length) return;
    const lote = { ...pendientes.current, ...camposCompatibles({ ...datosRef.current, ...pendientes.current }) };
    pendientes.current = {};
    setGuardando("guardando");
    if (demo || !usuario) {
      const k = `udreamms_demo_exp_${persona}`;
      localStorage.setItem(k, JSON.stringify({ ...JSON.parse(localStorage.getItem(k) || "{}"), ...lote }));
      setGuardando("guardado");
      return;
    }
    try {
      const r = await fetch("/api/portal/expediente", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${await token(usuario)}` },
        body: JSON.stringify({ persona, formData: lote }),
      });
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      setExpediente(j.expediente);
      setGuardando("guardado");
    } catch {
      pendientes.current = { ...lote, ...pendientes.current };
      setGuardando("error");
    }
  }, [demo, usuario, persona]);

  /** Cambia un campo y lo guarda solo, un segundo después de dejar de escribir. */
  const cambiar = useCallback((campo: string, valor: string) => {
    setDatos((d) => ({ ...d, [campo]: valor }));
    pendientes.current[campo] = valor;
    if (reloj.current) clearTimeout(reloj.current);
    reloj.current = setTimeout(enviar, 1000);
  }, [enviar]);

  const guardarYa = useCallback(async () => {
    if (reloj.current) clearTimeout(reloj.current);
    await enviar();
  }, [enviar]);

  // Si cierran la pestaña con cambios sin enviar, se intenta guardar.
  useEffect(() => {
    const alSalir = () => { if (Object.keys(pendientes.current).length) void enviar(); };
    window.addEventListener("pagehide", alSalir);
    return () => window.removeEventListener("pagehide", alSalir);
  }, [enviar]);

  const subir = useCallback(async (clave: string, archivo: File): Promise<string | null> => {
    if (!/^(application\/pdf|image\/(jpeg|png|webp|heic|heif))$/.test(archivo.type)) return "Sube un PDF o una foto.";
    if (archivo.size > 15 * 1024 * 1024) return "El archivo pesa más de 15 MB.";
    if (demo || !usuario) return "Para subir archivos entra con tu cuenta.";
    try {
      const [{ storage }, { ref, uploadBytes, getDownloadURL }] = await Promise.all([
        import("@/lib/firebase"),
        import("firebase/storage"),
      ]);
      const limpio = archivo.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
      const r = ref(storage, `uploads/${usuario.uid}/expediente/f1_${persona}/${clave}-${Date.now()}-${limpio}`);
      await uploadBytes(r, archivo, { contentType: archivo.type });
      const url = await getDownloadURL(r);
      const res = await fetch("/api/portal/expediente", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${await token(usuario)}` },
        body: JSON.stringify({ persona, documento: clave, archivo: { url, nombre: archivo.name, tipo: archivo.type, tamano: archivo.size } }),
      });
      if (!res.ok) return "No pudimos guardar el archivo. Inténtalo de nuevo.";
      setExpediente((await res.json()).expediente);
      return null;
    } catch {
      return "No pudimos subir el archivo. Revisa tu conexión e inténtalo de nuevo.";
    }
  }, [demo, usuario, persona]);

  const agregarPersona = useCallback(() => {
    const siguiente = String(Math.max(...personas.map((p) => Number(p) || 1)) + 1);
    setPersonas((p) => [...p, siguiente]);
    setPersona(siguiente);
  }, [personas]);

  return { persona, setPersona, personas, agregarPersona, expediente, datos, cambiar, guardarYa, subir, cargado, guardando };
}
