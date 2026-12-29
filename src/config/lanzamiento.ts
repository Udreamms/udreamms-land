/**
 * Interruptores del lanzamiento. Navegador y servidor leen lo mismo (valores fijados al compilar).
 *
 * Pagos del libro y de Hazlo tú:
 * - Producción: encendidos. Para apagarlos, crear NEXT_PUBLIC_PAGOS_APAGADOS=1 en Production y redesplegar.
 * - Vistas previas: solo con NEXT_PUBLIC_PAGOS_LIBRO=1 (y clave de prueba sk_test_).
 *
 * Correo al comprador: la web solo lo promete si RESEND_API_KEY existe en ese despliegue.
 */
const ENTORNO = process.env.NEXT_PUBLIC_VERCEL_ENV || "";

export const PAGOS_ACTIVOS =
  ENTORNO === "production"
    ? process.env.NEXT_PUBLIC_PAGOS_APAGADOS !== "1"
    : process.env.NEXT_PUBLIC_PAGOS_LIBRO === "1";

export const CORREO_ACTIVO = process.env.NEXT_PUBLIC_CORREO_ACTIVO === "1";
