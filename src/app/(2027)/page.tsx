import type { Metadata } from "next";
import Responsive from "@/ui2027/Responsive";
import HomeV6 from "@/tableros/web/HomeV6";
import HomeCelular from "@/tableros/web/HomeCelular";
import HomeReferido from "@/tableros/web/HomeReferido";
import HomeReferidoCelular from "@/tableros/web/HomeReferidoCelular";

export const metadata: Metadata = {
  title: "Udreamms · Visa de estudiante F-1",
  description: "Todo lo que necesitas para estudiar en Estados Unidos, en un solo lugar.",
};

/** Home. Si alguien llega con un enlace de referido (?ref=CODIGO) se muestra la Home de referido. */
export default async function Inicio({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  if (ref) {
    return <Responsive escritorio={<HomeReferido />} celular={<HomeReferidoCelular />} />;
  }
  return <Responsive escritorio={<HomeV6 />} celular={<HomeCelular />} />;
}
