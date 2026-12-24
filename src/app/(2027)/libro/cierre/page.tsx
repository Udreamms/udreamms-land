import type { Metadata } from "next";
import LibroVideoCierre from "@/tableros/plataforma/LibroVideoCierre";

export const metadata: Metadata = { title: "Cierre · Mi libro digital · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <LibroVideoCierre />;
}
