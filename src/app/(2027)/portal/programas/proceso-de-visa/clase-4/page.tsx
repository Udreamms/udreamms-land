import type { Metadata } from "next";
import Leccion3 from "@/tableros/plataforma/Leccion3";

export const metadata: Metadata = { title: "Clase 4 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <Leccion3 />;
}
