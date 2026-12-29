import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import Referidos from "@/tableros/web/Referidos";
import ReferidosCelular from "@/tableros/web/ReferidosCelular";

export const metadata: Metadata = { title: "Referidos · Udreamms" };

export default function Pagina() {
  return <Responsive escritorio={<Referidos />} celular={<ReferidosCelular />} />;
}
