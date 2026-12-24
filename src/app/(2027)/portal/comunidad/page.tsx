import type { Metadata } from "next";
import ConBarra from "@/ui2027/portal/ConBarra";
import { notFound } from "next/navigation";
import { INTERRUPTORES } from "@/config/interruptores";
import Comunidad from "@/tableros/plataforma/Comunidad";

export const metadata: Metadata = { title: "Comunidad · Udreamms", robots: { index: false } };

export default function Pagina() {
  if (!INTERRUPTORES.comunidad) notFound();
  return (
    <ConBarra activa={null}>
      <Comunidad />
    </ConBarra>
  );
}
