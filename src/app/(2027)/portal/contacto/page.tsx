import type { Metadata } from "next";
import ConBarra from "@/ui2027/portal/ConBarra";
import Contactanos from "@/tableros/plataforma/Contactanos";

export const metadata: Metadata = { title: "Contáctanos · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <ConBarra activa={null}>
      <Contactanos />
    </ConBarra>
  );
}
