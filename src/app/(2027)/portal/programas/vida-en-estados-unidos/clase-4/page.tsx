import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import Vida3 from "@/tableros/plataforma/Vida3";

export const metadata: Metadata = { title: "Clase 4 · Vida en Estados Unidos · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.vida) notFound();
  return (
    <PuertaPlan seccion="vidaCompleta">
      <Vida3 />
    </PuertaPlan>
  );
}
