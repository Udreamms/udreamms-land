import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import VidaE3 from "@/tableros/plataforma/VidaE3";

export const metadata: Metadata = { title: "Extra 3 · Vida en Estados Unidos · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.vida) notFound();
  return <VidaE3 />;
}
