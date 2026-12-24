import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import MiProceso from "@/tableros/plataforma/MiProceso";
import MiProcesoCelular from "@/tableros/plataforma/MiProcesoCelular";

export const metadata: Metadata = { title: "Mi proceso · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <Responsive escritorio={<MiProceso />} celular={<MiProcesoCelular />} />;
}
