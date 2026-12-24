import type { Metadata } from "next";
import LibroVideoEntrevista from "@/tableros/plataforma/LibroVideoEntrevista";

export const metadata: Metadata = { title: "Entrevista · Mi libro digital · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <LibroVideoEntrevista />;
}
