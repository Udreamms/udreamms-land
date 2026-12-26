import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import Leccion7 from "@/tableros/plataforma/Leccion7";

export const metadata: Metadata = { title: "Clase 8 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <PuertaPlan seccion="programa">
      <Leccion7 />
    </PuertaPlan>
  );
}
