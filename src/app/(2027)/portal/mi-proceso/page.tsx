import type { Metadata } from "next";
import ConBarra from "@/ui2027/portal/ConBarra";
import MiProcesoVivo from "@/tableros/plataforma/MiProcesoVivo";
import MiProceso from "@/tableros/plataforma/MiProceso";
import PuertaPlan from "@/ui2027/portal/PuertaPlan";

export const metadata: Metadata = { title: "Mi proceso · Udreamms", robots: { index: false } };

/*
 * Mi proceso con los datos reales del estudiante. Se arma desde el tablero Mi-proceso
 * (y las variantes familia / acompañante). El tablero de celular solo trae una sección de ejemplo,
 * así que en celular se usa esta misma versión con el menú de celular.
 */
export default function Pagina() {
  return (
    <ConBarra activa="proceso">
      <PuertaPlan seccion="proceso" vistaPrevia={<MiProceso />}>
        <MiProcesoVivo />
      </PuertaPlan>
    </ConBarra>
  );
}
