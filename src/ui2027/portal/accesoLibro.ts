/** Quién puede abrir Mi libro digital: quien compró el libro (Prepárate) o el plan Hazlo tú, que lo trae de regalo. */
export function tieneLibro(perfil: Record<string, any> | null | undefined): boolean {
  return Boolean(perfil?.purchased_libro_estudiante || perfil?.purchased_plan_hazlo_tu);
}
