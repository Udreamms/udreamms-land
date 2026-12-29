import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import VidaE4 from "@/tableros/plataforma/VidaE4";

export const metadata: Metadata = { title: "Extra 4 · Vida en Estados Unidos · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.vida) notFound();
  return (
    <PuertaPlan seccion="vida">
      <VidaE4 />
    </PuertaPlan>
  );
}
