import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import Leccion8 from "@/tableros/plataforma/Leccion8";

export const metadata: Metadata = { title: "Clase 9 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <PuertaPlan seccion="programa">
      <Leccion8 />
    </PuertaPlan>
  );
}
