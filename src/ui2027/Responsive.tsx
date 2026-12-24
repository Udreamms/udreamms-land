import type { ReactNode } from "react";

/**
 * Muestra el tablero de escritorio o el de celular según el ancho de pantalla
 * (corte en 760 px, el mismo que usan los tableros).
 */
export default function Responsive({ escritorio, celular }: { escritorio: ReactNode; celular: ReactNode }) {
  return (
    <>
      <div className="solo-escritorio">{escritorio}</div>
      <div className="solo-celular">{celular}</div>
    </>
  );
}
