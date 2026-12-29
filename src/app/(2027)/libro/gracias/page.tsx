import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import GraciasLibro from "@/tableros/web/GraciasLibro";
import GraciasLibroCelular from "@/tableros/web/GraciasLibroCelular";

export const metadata: Metadata = { title: "Gracias por tu compra · Udreamms" };

export default function Pagina() {
  return <Responsive escritorio={<GraciasLibro />} celular={<GraciasLibroCelular />} />;
}
