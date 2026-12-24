import type { Metadata } from "next";
import ConBarra from "@/ui2027/portal/ConBarra";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import Planes from "@/tableros/plataforma/Planes";

export const metadata: Metadata = { title: "Planes · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.siguienteNivel) notFound();
  return (
    <ConBarra activa={"siguiente"}>
      <Planes />
    </ConBarra>
  );
}
