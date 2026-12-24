import type { Metadata } from "next";
import ConBarra from "@/ui2027/portal/ConBarra";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import ProgramaCredito from "@/tableros/plataforma/ProgramaCredito";

export const metadata: Metadata = { title: "Crédito · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.siguienteNivel) notFound();
  return (
    <ConBarra activa={"siguiente"}>
      <ProgramaCredito />
    </ConBarra>
  );
}
