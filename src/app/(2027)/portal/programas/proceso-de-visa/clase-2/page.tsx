import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import Leccion from "@/tableros/plataforma/Leccion";
import LeccionCelular from "@/tableros/plataforma/LeccionCelular";

export const metadata: Metadata = { title: "Clase 2 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <Responsive escritorio={<Leccion />} celular={<LeccionCelular />} />;
}
