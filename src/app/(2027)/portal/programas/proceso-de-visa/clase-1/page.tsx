import type { Metadata } from "next";
import Leccion0 from "@/tableros/plataforma/Leccion0";

export const metadata: Metadata = { title: "Clase 1 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <Leccion0 />;
}
