import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import Vida8 from "@/tableros/plataforma/Vida8";

export const metadata: Metadata = { title: "Clase 9 · Vida en Estados Unidos · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.vida) notFound();
  return (
    <PuertaPlan seccion="vidaCompleta">
      <Vida8 />
    </PuertaPlan>
  );
}
