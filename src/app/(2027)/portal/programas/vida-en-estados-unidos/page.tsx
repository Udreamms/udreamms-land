import type { Metadata } from "next";
import ConBarra from "@/ui2027/portal/ConBarra";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import ProgramaVida from "@/tableros/plataforma/ProgramaVida";

export const metadata: Metadata = { title: "Vida en Estados Unidos · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.vida) notFound();
  return (
    <ConBarra activa={"programas"}>
      <ProgramaVida />
    </ConBarra>
  );
}
