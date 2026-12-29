import type { Metadata } from "next";
import Terminos from "@/tableros/web/Terminos";

export const metadata: Metadata = { title: "Términos y condiciones · Udreamms" };

export default function Pagina() {
  return <Terminos />;
}
