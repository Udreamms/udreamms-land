import type { ReactNode } from "react";
import { BarraCelular, EncabezadoCelular, type Seccion } from "./BarraCelular";

/** Tablero de escritorio de la plataforma con el menú de celular (ver base2027.css). */
export default function ConBarra({ activa, children }: { activa: Seccion; children: ReactNode }) {
  return (
    <div className="portal-con-barra">
      <div className="portal-barra-celular arriba"><EncabezadoCelular /></div>
      {children}
      <div className="portal-barra-celular abajo"><BarraCelular activa={activa} /></div>
    </div>
  );
}
