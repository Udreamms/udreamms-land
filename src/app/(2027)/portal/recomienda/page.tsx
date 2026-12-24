import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import Recomienda from "@/tableros/plataforma/Recomienda";
import RecomiendaCelular from "@/tableros/plataforma/RecomiendaCelular";

export const metadata: Metadata = { title: "Recomienda y gana · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <Responsive escritorio={<Recomienda />} celular={<RecomiendaCelular />} />;
}
