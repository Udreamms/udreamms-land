import type { Metadata } from "next";
import LibroVideoBienvenida from "@/tableros/plataforma/LibroVideoBienvenida";

export const metadata: Metadata = { title: "Bienvenida · Mi libro digital · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <LibroVideoBienvenida />;
}
