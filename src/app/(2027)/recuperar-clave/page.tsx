import type { Metadata } from "next";
import RecuperarClave from "@/ui2027/RecuperarClave";

export const metadata: Metadata = { title: "Recupera tu contraseña · Udreamms", robots: { index: false } };

export default function Pagina() {
  return <RecuperarClave />;
}
