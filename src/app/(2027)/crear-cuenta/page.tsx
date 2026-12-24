import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import PortalAcceso from "@/tableros/web/PortalAcceso";
import PortalAccesoCelular from "@/tableros/web/PortalAccesoCelular";

export const metadata: Metadata = { title: "Crea tu cuenta · Udreamms" };

export default function Pagina() {
  return <Responsive escritorio={<PortalAcceso />} celular={<PortalAccesoCelular />} />;
}
