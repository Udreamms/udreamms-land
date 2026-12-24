import type { Metadata } from "next";
import Privacidad from "@/tableros/web/Privacidad";

export const metadata: Metadata = { title: "Política de privacidad · Udreamms" };

export default function Pagina() {
  return <Privacidad />;
}
