/**
 * Videos de YouTube de la web 2027 (los mismos de la web anterior).
 * Testimonios: un Short por tarjeta de "Historias reales", en el orden de las tarjetas (Diego, Nicole, Noelia).
 */
export const TESTIMONIOS = ["BMUmTjVBqxI", "4VLdkd8Slko", "YqSJmu3Au0k"];

/**
 * Tarjetas de "Historias reales" de la Home (escritorio: 3 por fila).
 * foto: imagen en public/medios/testimonios/ que se ve antes de darle play
 * (si falta, se usa la miniatura de YouTube).
 */
export type Historia = { nombre: string; detalle: string; frase?: string; video?: string; foto?: string };
/** Orden de la persona: arriba Diego, Marianys y Carlos; abajo Felipe, Nicole y Noelia.
 *  Videos en el orden en que la persona mandó los enlaces (2026-12-26); falta que confirme que cada uno va con esa persona. */
const F = "/medios/testimonios/";
export const HISTORIAS: Historia[] = [
  { nombre: "Diego Arana", detalle: "Diego Arana", foto: F + "diego-arana.jpg", video: "YqSJmu3Au0k" },
  { nombre: "Marianys Saenz", detalle: "Marianys Saenz", foto: F + "marianys-saenz.jpg", video: "STuxOnpOe3s" },
  { nombre: "Carlos Saldana", detalle: "Carlos Saldana", foto: F + "carlos-saldana.jpg", video: "BMUmTjVBqxI" },
  { nombre: "Felipe Pan", detalle: "Felipe Pan", foto: F + "felipe-pan.jpg", video: "AKEiWDozscw" },
  { nombre: "Nicole Vaca", detalle: "Nicole Vaca", foto: F + "nicole-vaca.jpg", video: "2UI_aMQTUco" },
  { nombre: "Noelia Barriga", detalle: "Noelia Barriga", foto: F + "noelia-barriga.jpg", video: "_YjuuYRG08c" },
];
export const TESTIMONIO_EXTRA = "_YjuuYRG08c";

/** Video de directores: entrevista completa, desde el minuto 1:12. */
export const VIDEO_DIRECTORES = { id: "t-tP6hhtCO4", desde: 72 };
