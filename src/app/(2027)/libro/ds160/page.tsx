import type { Metadata } from "next";
import LibroVideoDs160 from "@/tableros/plataforma/LibroVideoDs160";

export const metadata: Metadata = { title: "DS-160 · Mi libro digital · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <LibroVideoDs160 />;
}
