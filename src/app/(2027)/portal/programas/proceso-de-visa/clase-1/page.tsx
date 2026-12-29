import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import Leccion0 from "@/tableros/plataforma/Leccion0";

export const metadata: Metadata = { title: "Clase 1 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <PuertaPlan seccion="programa">
      <Leccion0 />
    </PuertaPlan>
  );
}
