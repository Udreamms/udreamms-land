import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import Filtro from "@/tableros/web/Filtro";
import FiltroCelular from "@/tableros/web/FiltroCelular";

export const metadata: Metadata = { title: "Confirma tu perfil · Udreamms" };

export default function Pagina() {
  return <Responsive escritorio={<Filtro />} celular={<FiltroCelular />} />;
}
