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

export type Acceso = { proceso: boolean; programa: boolean; libro: boolean };

export function accesoPorPerfil(perfil: Record<string, any> | null | undefined): Acceso {
  return { proceso: tieneMiProceso(perfil), programa: tienePrograma(perfil), libro: tieneLibro(perfil) };
}
