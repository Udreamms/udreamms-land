import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import Leccion5 from "@/tableros/plataforma/Leccion5";

export const metadata: Metadata = { title: "Clase 6 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <PuertaPlan seccion="programa">
      <Leccion5 />
    </PuertaPlan>
  );
}
