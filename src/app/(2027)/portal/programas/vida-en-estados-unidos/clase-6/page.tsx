import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import Vida5 from "@/tableros/plataforma/Vida5";

export const metadata: Metadata = { title: "Clase 6 · Vida en Estados Unidos · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.vida) notFound();
  return <Vida5 />;
}
