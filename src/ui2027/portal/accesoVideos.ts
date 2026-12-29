import { tieneLibro } from "./accesoLibro";

/**
 * Quién ve las clases del programa Proceso de visa: planes Hazlo tú, Esencial y Llegada.
 * También quien ya tenía el curso o un plan completo en la plataforma anterior.
 */
export function tienePrograma(perfil: Record<string, any> | null | undefined): boolean {
  return [
    "purchased_plan_hazlo_tu",
    "purchased_plan_esencial",
    "purchased_plan_llegada",
    "purchased_plan_pro",
    "purchased_plan_elite",
    "purchased_plan_allinclusive",
    "purchased_curso_estudiante",
  ].some((c) => Boolean(perfil?.[c]));
}

export function puedeVer(grupo: "programa" | "libro", perfil: Record<string, any> | null | undefined): boolean {
  return grupo === "libro" ? tieneLibro(perfil) : tienePrograma(perfil);
}
