import type { Metadata } from "next";
import ConBarra from "@/ui2027/portal/ConBarra";
import Perfil from "@/tableros/plataforma/Perfil";

export const metadata: Metadata = { title: "Mi perfil · Udreamms", robots: { index: false } };

export default function Pagina() {
  return (
    <ConBarra activa={null}>
      <Perfil />
    </ConBarra>
  );
}
