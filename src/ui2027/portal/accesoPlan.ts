import { tieneLibro } from "./accesoLibro";
import { tienePrograma } from "./accesoVideos";

/**
 * Qué abre cada plan en el portal (lo mismo se revisa en el servidor).
 *  - Prepárate (libro): Mi libro digital.
 *  - Hazlo tú: Mis programas (Proceso de visa) y Mi libro digital de regalo. Sin Mi proceso.
 *  - Esencial y Llegada: Mi proceso y Mis programas.
 * Los estudiantes de la plataforma anterior conservan Mi proceso: planes viejos,
 * trámites comprados sueltos, o un expediente que ya existe (eso lo revisa el servidor).
 */
// Mi proceso es para quien hace el trámite con un agente de Udreamms (Esencial, Llegada y planes viejos).
const CAMPOS_PROCESO = [
  "purchased_plan_esencial",
  "purchased_plan_llegada",
  "purchased_plan_pro",
  "purchased_plan_elite",
  "purchased_plan_allinclusive",
  "purchased_aplicacion_escuela",
  "purchased_sevis",
  "purchased_entrevista_embajada",
];

export function tieneMiProceso(perfil: Record<string, any> | null | undefined): boolean {
  return CAMPOS_PROCESO.some((c) => Boolean(perfil?.[c]));
}

/**
 * Vida en Estados Unidos (decidido por la persona, 2026-12-26):
 *  - Al marcar "¡Me aprobaron la visa!" se abre gratis el comienzo: Bienvenida y las 6 de "Cuida tu estatus".
 *  - Las lecciones 1 a 8 (licencia, banco, crédito, ITIN, impuestos, vivienda, transporte, vida diaria) son del plan Llegada.
 *  - Esencial recibe solo la parte gratis.
 */
export function tieneVidaCompleta(perfil: Record<string, any> | null | undefined): boolean {
  return Boolean(perfil?.purchased_plan_llegada || perfil?.purchased_plan_allinclusive);
}

export function tieneVidaInicio(perfil: Record<string, any> | null | undefined): boolean {
  return Boolean(perfil?.visaAprobada) || tieneVidaCompleta(perfil);
}

export type Acceso = { proceso: boolean; programa: boolean; libro: boolean; vida: boolean; vidaCompleta: boolean };

export function accesoPorPerfil(perfil: Record<string, any> | null | undefined): Acceso {
  return {
    proceso: tieneMiProceso(perfil),
    programa: tienePrograma(perfil),
    libro: tieneLibro(perfil),
    vida: tieneVidaInicio(perfil),
    vidaCompleta: tieneVidaCompleta(perfil),
  };
}
