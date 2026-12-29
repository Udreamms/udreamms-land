import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import Libro from "@/tableros/web/Libro";
import LibroCelular from "@/tableros/web/LibroCelular";

export const metadata: Metadata = { title: "Libro digital · Udreamms" };

export default function Pagina() {
  return <Responsive escritorio={<Libro />} celular={<LibroCelular />} />;
}
