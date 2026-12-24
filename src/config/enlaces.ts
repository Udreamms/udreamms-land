/**
 * Enlaces pendientes o externos. Cámbialos aquí (o con la variable de entorno
 * indicada en Vercel) sin tocar las páginas.
 */
export const ENLACES = {
  /** "Crear mi cuenta" de las páginas públicas del libro → registro. */
  crearCuenta: process.env.NEXT_PUBLIC_ENLACE_CREAR_CUENTA || "/crear-cuenta",
  /** "Ver plan Esencial" (clases 2 y 4) → página del plan Esencial. */
  planEsencial: process.env.NEXT_PUBLIC_ENLACE_PLAN_ESENCIAL || "#plan-esencial",
  /** "Agendar videollamada" (Contáctanos) → calendario. */
  agendarVideollamada: process.env.NEXT_PUBLIC_ENLACE_AGENDAR_VIDEOLLAMADA || "#agendar-videollamada",
  /** Calendario de la reunión (/reunion). Pendiente. */
  calendarioReunion: process.env.NEXT_PUBLIC_ENLACE_CALENDARIO_REUNION || "",
  /** Descarga del PDF del libro después de comprarlo (/libro/gracias). Pendiente. */
  descargaLibro: process.env.NEXT_PUBLIC_ENLACE_DESCARGA_LIBRO || "",
  /** Descarga del Plan de 30 días. Pendiente. */
  plan30Dias: process.env.NEXT_PUBLIC_ENLACE_PLAN_30_DIAS || "",

  /** Pagos con Stripe. Pendientes: no se conectan sin aprobación. */
  stripeLibro: process.env.NEXT_PUBLIC_STRIPE_LIBRO || "",
  stripeSimulaciones: process.env.NEXT_PUBLIC_STRIPE_SIMULACIONES || "",
  stripeHazloTu: process.env.NEXT_PUBLIC_STRIPE_HAZLO_TU || "",
  stripeEsencial: process.env.NEXT_PUBLIC_STRIPE_ESENCIAL || "",
  stripeLlegada: process.env.NEXT_PUBLIC_STRIPE_LLEGADA || "",

  /** Contacto. */
  whatsapp: "https://wa.me/13854162224",
  correo: "mailto:services@udreamms.com",
} as const;

/** Si un enlace pendiente está vacío, el botón lleva a un ancla neutra en la misma página. */
export function enlace(valor: string, ancla = "#") {
  return valor || ancla;
}
