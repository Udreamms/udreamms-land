import type { Metadata } from "next";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";
import ConBarra from "@/ui2027/portal/ConBarra";
import ProgramaProceso from "@/tableros/plataforma/ProgramaProceso";

export const metadata: Metadata = {
  title: "Proceso de visa · Udreamms",
  robots: { index: false },
};

export default function Pagina() {
  return (
    <PuertaPlan seccion="programa">
      <ConBarra activa={"programas"}>
        <ProgramaProceso />
      </ConBarra>
    </PuertaPlan>
  );
}
