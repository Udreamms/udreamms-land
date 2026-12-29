import { redirect } from "next/navigation";

/** "Mis programas": por ahora el único programa abierto es Proceso de visa. */
export default function Pagina() {
  redirect("/portal/programas/proceso-de-visa");
}
