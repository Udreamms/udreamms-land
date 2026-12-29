"use client";

import { useEffect } from "react";
import PantallaCuenta, { estilos as e } from "./PantallaCuenta";
import { medirCompra } from "./medicion";

const DESTINO = encodeURIComponent("/portal/programas/proceso-de-visa");

/** Página de gracias de Hazlo tú (después del pago en Stripe). */
export default function GraciasHazloTu() {
  useEffect(() => {
    void medirCompra();
  }, []);
  return (
    <PantallaCuenta>
      <div style={e.icono} aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
      </div>
      <h1 style={e.titulo}>
        ¡Ya tienes <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", color: "#99182A" }}>Hazlo tú!</em>
      </h1>
      <p style={e.texto}>Gracias por tu compra. Tus 8 lecciones en video y tu libro digital de regalo te esperan en tu portal Udreamms.</p>
      <p style={e.texto}>Crea tu cuenta con el mismo correo de tu compra, o entra si ya la tienes.</p>
      <a href={`/crear-cuenta?next=${DESTINO}`} style={{ ...e.boton, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>Crear mi cuenta</a>
      <a href={`/crear-cuenta?mode=login&next=${DESTINO}`} style={e.enlace}>Ya tengo cuenta: entrar</a>
      <p style={{ ...e.texto, fontSize: "13px" }}>¿Dudas? Escríbenos por WhatsApp al +1 385 416 2224 o a services@udreamms.com.</p>
    </PantallaCuenta>
  );
}
