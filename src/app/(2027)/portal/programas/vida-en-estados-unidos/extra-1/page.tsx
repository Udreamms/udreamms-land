import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import VidaE1 from "@/tableros/plataforma/VidaE1";

export const metadata: Metadata = { title: "Extra 1 · Vida en Estados Unidos · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.vida) notFound();
  return (
    <PuertaPlan seccion="vida">
      <VidaE1 />
    </PuertaPlan>
  );
}
