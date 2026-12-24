import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import Main from "@/tableros/plataforma/Main";
import InicioCelular from "@/tableros/plataforma/InicioCelular";

export const metadata: Metadata = { title: "Inicio · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <Responsive escritorio={<Main />} celular={<InicioCelular />} />;
}
