import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import Inicio2027 from "@/ui2027/web2027/Inicio2027";
import HomeReferido from "@/tableros/web/HomeReferido";
import HomeReferidoCelular from "@/tableros/web/HomeReferidoCelular";

export const metadata: Metadata = {
  title: "Udreamms · Visa de estudiante F-1",
  description: "Todo lo que necesitas para estudiar en Estados Unidos, en un solo lugar.",
};

/** Home (diseño aprobado el 2027-01-01). Si alguien llega con un enlace de referido (?ref=CODIGO) se muestra la Home de referido. */
export default async function Inicio({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  if (ref) {
    return <Responsive escritorio={<HomeReferido />} celular={<HomeReferidoCelular />} />;
  }
  return <Inicio2027 />;
}
