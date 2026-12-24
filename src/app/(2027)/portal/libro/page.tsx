import type { Metadata } from "next";
import ConBarra from "@/ui2027/portal/ConBarra";
import LibroDigital from "@/tableros/plataforma/LibroDigital";

export const metadata: Metadata = { title: "Mi libro digital · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <ConBarra activa={null}>
      <LibroDigital />
    </ConBarra>
  );
}
