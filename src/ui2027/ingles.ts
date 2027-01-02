"use client";

import { medir } from "./medicion";
import { sesionEmbudo } from "./embudo";

/**
 * Formulario "Pide tu primera clase gratis" (bloque Inglés online de /visa).
 * Lee nombre, WhatsApp y correo del mismo recuadro, los guarda en el tablero de
 * leads (/api/evaluacion, paso "ingles") y solo entonces muestra el "¡Listo!".
 */
export async function enviarClaseIngles(e: React.MouseEvent<HTMLButtonElement>, nivel: string, listo: () => void, codigo = "") {
  const boton = e.currentTarget;
  const caja = boton.parentElement;
  if (!caja || boton.dataset.enviando === "1") return;
  const campo = (n: string) => caja.querySelector<HTMLInputElement>(`input[name="${n}"]`);
  const nombre = campo("nombre");
  const whatsapp = campo("whatsapp");
  const correo = campo("correo");
  if (whatsapp) {
    const d = (codigo + whatsapp.value).replace(/\D/g, "").length;
    whatsapp.setCustomValidity(d >= 8 && d <= 15 ? "" : "Escribe tu número de WhatsApp con el código de tu país");
  }
  for (const c of [nombre, whatsapp, correo]) if (c && !c.reportValidity()) return;

  const texto = boton.textContent;
  boton.dataset.enviando = "1";
  boton.textContent = "Enviando…";
  let ok = false;
  try {
    const res = await fetch("/api/evaluacion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: sesionEmbudo(),
        paso: "ingles",
        nombre: nombre?.value,
        whatsapp: codigo && whatsapp ? `${codigo} ${whatsapp.value}` : whatsapp?.value,
        correo: correo?.value,
        nivel,
      }),
    });
    ok = res.ok;
  } catch {
    ok = false;
  }
  boton.dataset.enviando = "";
  if (ok) {
    medir("Lead", { content_name: "Clase de inglés gratis" });
    listo();
  } else {
    boton.textContent = "No se pudo enviar. Intenta otra vez.";
    setTimeout(() => (boton.textContent = texto), 4000);
  }
}
