import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import Responsive from "@/ui2027/Responsive";
import Recomendados from "@/tableros/plataforma/Recomendados";
import SiguienteNivelCelular from "@/tableros/plataforma/SiguienteNivelCelular";

export const metadata: Metadata = { title: "Siguiente nivel · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.siguienteNivel) notFound();
  return <Responsive escritorio={<Recomendados />} celular={<SiguienteNivelCelular />} />;
}
