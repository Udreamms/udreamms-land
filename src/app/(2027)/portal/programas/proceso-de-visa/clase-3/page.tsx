import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import Leccion2 from "@/tableros/plataforma/Leccion2";

export const metadata: Metadata = { title: "Clase 3 · Proceso de visa · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <PuertaPlan seccion="programa">
      <Leccion2 />
    </PuertaPlan>
  );
}
