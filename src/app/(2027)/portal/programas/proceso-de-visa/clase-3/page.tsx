import type { Metadata } from "next";
import Leccion2 from "@/tableros/plataforma/Leccion2";

export const metadata: Metadata = { title: "Clase 3 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <Leccion2 />;
}
