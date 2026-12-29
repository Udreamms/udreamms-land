/**
 * La vista previa usa la misma base de datos que udreamms.com. Para que una compra de prueba nunca abra
 * planes en la cuenta real de un cliente, fuera de producción solo se aplican compras a los correos de
 * PRUEBA_CORREOS (separados por comas). Sin esa variable, en la vista previa no se aplica ninguna.
 */
export function compraPermitida(email: string | undefined | null): boolean {
  if (process.env.VERCEL_ENV === "production") return true;
  const lista = (process.env.PRUEBA_CORREOS || "").split(",").map((c) => c.trim().toLowerCase()).filter(Boolean);
  return Boolean(email) && lista.includes(String(email).trim().toLowerCase());
}
