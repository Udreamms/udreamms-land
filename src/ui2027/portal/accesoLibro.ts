/** Quién puede abrir Mi libro digital (PDF, plan de 30 días y videos del libro): solo quien compró el libro. Hazlo tú es otro producto y no lo incluye. */
export function tieneLibro(perfil: Record<string, any> | null | undefined): boolean {
  return Boolean(perfil?.purchased_libro_estudiante);
}
