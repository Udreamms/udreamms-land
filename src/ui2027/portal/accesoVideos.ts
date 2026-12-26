import { tieneLibro } from "./accesoLibro";

/** Quién ve las clases del programa Proceso de visa: planes Hazlo tú, Esencial y Llegada. */
export function tienePrograma(perfil: Record<string, any> | null | undefined): boolean {
  return Boolean(perfil?.purchased_plan_hazlo_tu || perfil?.purchased_plan_esencial || perfil?.purchased_plan_llegada);
}

export function puedeVer(grupo: "programa" | "libro", perfil: Record<string, any> | null | undefined): boolean {
  return grupo === "libro" ? tieneLibro(perfil) : tienePrograma(perfil);
}
