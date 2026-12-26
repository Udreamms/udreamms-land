"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useSesion } from "./Sesion";
import { tieneLibro } from "./accesoLibro";

/** Muestra Mi libro digital solo a quien lo compró; a los demás los lleva a la página del libro. */
export default function AccesoLibro({ children }: { children: ReactNode }) {
  const { perfil, demo } = useSesion();
  const router = useRouter();
  const permitido = demo || tieneLibro(perfil);
  const cargado = demo || perfil !== null;
  useEffect(() => {
    if (cargado && !permitido) router.replace("/libro");
  }, [cargado, permitido, router]);
  if (!cargado || !permitido) return null;
  return <>{children}</>;
}
