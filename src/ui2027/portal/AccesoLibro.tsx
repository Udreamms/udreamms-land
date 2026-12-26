"use client";

import type { ReactNode } from "react";
import PuertaPlan from "./PuertaPlan";

/** Mi libro digital: solo para quien compró el libro (Hazlo tú no lo incluye). Los demás ven el aviso para comprarlo. */
export default function AccesoLibro({ children }: { children: ReactNode }) {
  return <PuertaPlan seccion="libro">{children}</PuertaPlan>;
}
