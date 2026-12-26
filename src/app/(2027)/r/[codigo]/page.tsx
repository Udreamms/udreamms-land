import { redirect } from "next/navigation";

/** Enlace corto de quien recomienda: udreamms.com/r/diego → Home de referido con ?ref=DIEGO (se recuerda 60 días). */
export default async function EnlaceReferido({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const limpio = decodeURIComponent(codigo || "").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 40);
  redirect(limpio ? `/?ref=${limpio}` : "/");
}
