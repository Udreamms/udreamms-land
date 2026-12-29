import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import Visa from "@/tableros/web/Visa";
import VisaCelular from "@/tableros/web/VisaCelular";

export const metadata: Metadata = { title: "Visa de estudiante F-1 · Udreamms" };

export default function Pagina() {
  return <Responsive escritorio={<Visa />} celular={<VisaCelular />} />;
}
