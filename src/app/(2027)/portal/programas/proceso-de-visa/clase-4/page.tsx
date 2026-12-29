import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import Leccion3 from "@/tableros/plataforma/Leccion3";

export const metadata: Metadata = { title: "Clase 4 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <PuertaPlan seccion="programa">
      <Leccion3 />
    </PuertaPlan>
  );
}
