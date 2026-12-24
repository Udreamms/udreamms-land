import type { Metadata } from "next";
import FormularioV6 from "@/tableros/web/FormularioV6";

export const metadata: Metadata = { title: "Asesoría gratis · Udreamms" };

export default function Pagina() {
  return <FormularioV6 />;
}
