import type { Metadata } from "next";
import LibroVideoNegacion from "@/tableros/plataforma/LibroVideoNegacion";

export const metadata: Metadata = { title: "Negación · Mi libro digital · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <LibroVideoNegacion />;
}
