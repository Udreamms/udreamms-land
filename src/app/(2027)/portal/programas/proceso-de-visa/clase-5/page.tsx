import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import Leccion4 from "@/tableros/plataforma/Leccion4";

export const metadata: Metadata = { title: "Clase 5 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <PuertaPlan seccion="programa">
      <Leccion4 />
    </PuertaPlan>
  );
}
