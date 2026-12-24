import type { Metadata } from "next";
import PreguntasFrecuentes from "@/tableros/plataforma/PreguntasFrecuentes";

export const metadata: Metadata = { title: "Preguntas frecuentes · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <PreguntasFrecuentes />;
}
