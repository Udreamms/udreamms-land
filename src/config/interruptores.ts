/**
 * Interruptores de lo que está en pausa.
 *
 * Todo empieza apagado. Para encender algo, en Vercel → Settings → Environment
 * Variables pon la variable en "1" y vuelve a desplegar. No hay que tocar código.
 */
const encendido = (v: string | undefined) => v === "1" || v === "true";
/** Vista previa de Vercel (rama rediseno-2027), nunca producción. */
const vistaPrevia = (process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.VERCEL_ENV) === "preview";

export const INTERRUPTORES = {
  /** Programa Vida en Estados Unidos (Programa-Vida, Vida-0 a Vida-8, Vida-E1 a Vida-E6). */
  /** En la vista previa siempre está encendido, para revisarlo (aprobado por la persona el 2026-12-26). */
  vida: encendido(process.env.NEXT_PUBLIC_VIDA) || vistaPrevia,
  /** Siguiente nivel (Recomendados, Siguiente-nivel-celular, Programa-Credito, Planes). */
  siguienteNivel: encendido(process.env.NEXT_PUBLIC_SIGUIENTE_NIVEL),
  /** Comunidad. */
  comunidad: encendido(process.env.NEXT_PUBLIC_COMUNIDAD),
  /** Udreamms+ (Próximamente). */
  udreammsPlus: encendido(process.env.NEXT_PUBLIC_UDREAMMS_PLUS),
} as const;

export type Interruptor = keyof typeof INTERRUPTORES;

/** Rutas que dependen de un interruptor. Si está apagado, la ruta responde "no encontrada". */
export const RUTAS_CON_INTERRUPTOR: { prefijo: string; interruptor: Interruptor }[] = [
  { prefijo: "/portal/programas/vida-en-estados-unidos", interruptor: "vida" },
  { prefijo: "/portal/siguiente-nivel", interruptor: "siguienteNivel" },
  { prefijo: "/portal/comunidad", interruptor: "comunidad" },
  { prefijo: "/portal/udreamms-plus", interruptor: "udreammsPlus" },
];

export function rutaVisible(ruta: string): boolean {
  const regla = RUTAS_CON_INTERRUPTOR.find((r) => ruta === r.prefijo || ruta.startsWith(r.prefijo + "/"));
  return !regla || INTERRUPTORES[regla.interruptor];
}
