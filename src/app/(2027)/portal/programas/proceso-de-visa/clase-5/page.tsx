import type { Metadata } from "next";
import Leccion4 from "@/tableros/plataforma/Leccion4";

export const metadata: Metadata = { title: "Clase 5 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <Leccion4 />;
}
