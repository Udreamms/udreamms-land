import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import Reunion from "@/tableros/web/Reunion";
import ReunionCelular from "@/tableros/web/ReunionCelular";

export const metadata: Metadata = { title: "Agenda tu asesoría · Udreamms" };

export default function Pagina() {
  return <Responsive escritorio={<Reunion />} celular={<ReunionCelular />} />;
}
