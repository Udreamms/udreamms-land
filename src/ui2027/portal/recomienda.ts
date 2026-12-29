"use client";

import { useEffect, useState } from "react";
import { ENLACES } from "@/config/enlaces";
import { useSesion } from "./Sesion";

/** Datos de "Recomienda y gana": enlace personal, amigos y ganancias (de /api/portal/recomienda). */

export type Amigo = { nombre: string; donde: string; estado: string; ganas: number };
type Datos = {
  codigo: string;
  amigos: Amigo[];
  resumen: { invitados: number; enProceso: number; compraron: number; ganado: number; enEspera?: number; disponible: number; pagado?: number; hazloTu: number };
};

const VACIO: Datos = { codigo: "", amigos: [], resumen: { invitados: 0, enProceso: 0, compraron: 0, ganado: 0, disponible: 0, hazloTu: 0 } };

export function useRecomienda() {
  const { usuario, demo } = useSesion();
  const [datos, setDatos] = useState<Datos>(demo ? { ...VACIO, codigo: "ROOSEVELT" } : VACIO);
  const [copiado, setCopiado] = useState(false);
  const [metodo, setMetodo] = useState("");

  useEffect(() => {
    if (demo || !usuario) return;
    let vivo = true;
    usuario
      .getIdToken()
      .then((t) => fetch("/api/portal/recomienda", { headers: { Authorization: `Bearer ${t}` } }))
      .then((r) => r.json())
      .then((j) => { if (vivo && j.codigo) setDatos(j); })
      .catch(() => {});
    return () => { vivo = false; };
  }, [usuario, demo]);

  const enlaceVisible = datos.codigo ? `udreamms.com/r/${datos.codigo.toLowerCase()}` : "udreamms.com/r/…";
  const enlaceCompleto = `https://${enlaceVisible}`;
  const mensaje = `Estoy usando Udreamms para mi visa de estudiante. Con mi enlace tienes descuento: $10 en el programa Hazlo tú o $50 en los planes Esencial y Llegada: ${enlaceCompleto}`;

  const copiar = async (texto = enlaceCompleto) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      /* el navegador no dejó copiar */
    }
  };

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
  const instagram = async (e: React.MouseEvent) => {
    e.preventDefault();
    await copiar(mensaje);
    window.open("https://www.instagram.com/", "_blank", "noopener");
  };

  const pedirPago = (e: React.MouseEvent) => {
    if (!metodo || datos.resumen.disponible <= 0 || demo || !usuario) {
      e.preventDefault();
      return;
    }
    // La solicitud queda en el panel del equipo y además se avisa por WhatsApp.
    // El pago lo hace el equipo, por PayPal o transferencia: aquí no se envía dinero.
    usuario
      .getIdToken()
      .then((t) =>
        fetch("/api/portal/recomienda", {
          method: "POST",
          headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json" },
          body: JSON.stringify({ metodo }),
          keepalive: true,
        }),
      )
      .catch(() => {});
  };
  const enlacePago = `${ENLACES.whatsapp}?text=${encodeURIComponent(
    `Hola, quiero cobrar mis ganancias de Recomienda y gana ($${datos.resumen.disponible}). Código: ${datos.codigo}. Método: ${metodo}.`,
  )}`;

  return { ...datos, enlaceVisible, enlaceCompleto, mensaje, copiar, copiado, whatsapp, instagram, metodo, setMetodo, pedirPago, enlacePago };
}

export const dinero = (n: number) => (n > 0 ? `$${n}` : "—");
