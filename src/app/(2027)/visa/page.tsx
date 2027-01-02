import type { Metadata } from "next";
import Visa2027 from "@/ui2027/web2027/Visa2027";

export const metadata: Metadata = { title: "Visa de estudiante F-1 · Udreamms" };

/** Visa de estudiante (diseño aprobado el 2027-01-01). */
export default function Pagina() {
  return <Visa2027 />;
}
