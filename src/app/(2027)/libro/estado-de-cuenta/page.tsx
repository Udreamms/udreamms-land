import type { Metadata } from "next";
import LibroVideoEstadoDeCuenta from "@/tableros/plataforma/LibroVideoEstadoDeCuenta";

export const metadata: Metadata = { title: "Estado de cuenta · Mi libro digital · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <LibroVideoEstadoDeCuenta />;
}
