import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import Vida1 from "@/tableros/plataforma/Vida1";

export const metadata: Metadata = { title: "Clase 2 · Vida en Estados Unidos · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.vida) notFound();
  return (
    <PuertaPlan seccion="vidaCompleta">
      <Vida1 />
    </PuertaPlan>
  );
}
