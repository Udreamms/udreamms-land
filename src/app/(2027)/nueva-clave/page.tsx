import type { Metadata } from "next";
import NuevaClave from "@/ui2027/NuevaClave";

export const metadata: Metadata = { title: "Crea tu nueva contraseña · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <NuevaClave />;
}
