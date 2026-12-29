import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import Leccion6 from "@/tableros/plataforma/Leccion6";

export const metadata: Metadata = { title: "Clase 7 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <PuertaPlan seccion="programa">
      <Leccion6 />
    </PuertaPlan>
  );
}
