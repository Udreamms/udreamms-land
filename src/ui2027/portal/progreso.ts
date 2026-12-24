"use client";

import { useEffect, useState } from "react";
import { useSesion } from "./Sesion";

/**
 * Avance del programa Proceso de visa: qué clases marcó como vistas el estudiante.
 * Se guarda en users/{uid}.progresoVisa (lista de números de clase, 1 a 9).
 */
export const TOTAL_CLASES = 9;

export function useProgreso() {
  const { usuario, perfil, demo } = useSesion();
  const [local, setLocal] = useState<number[] | null>(null);

  useEffect(() => {
    if (demo) setLocal(JSON.parse(localStorage.getItem("udreamms_demo_progreso") || "[1]"));
  }, [demo]);

  const vistas: number[] = local ?? (Array.isArray(perfil?.progresoVisa) ? perfil!.progresoVisa : []);
  const vista = (n: number) => vistas.includes(n);
  let actual = 1;
  while (actual <= TOTAL_CLASES && vista(actual)) actual++;
  if (actual > TOTAL_CLASES) actual = TOTAL_CLASES;
  const porcentaje = Math.round((vistas.filter((n) => n >= 1 && n <= TOTAL_CLASES).length / TOTAL_CLASES) * 100);

  const marcar = async (n: number) => {
    const nuevas = vista(n) ? vistas.filter((x) => x !== n) : [...vistas, n].sort((a, b) => a - b);
    setLocal(nuevas);
    if (demo || !usuario) {
      localStorage.setItem("udreamms_demo_progreso", JSON.stringify(nuevas));
      return;
    }
    try {
      const [{ db }, { doc, setDoc }] = await Promise.all([import("@/lib/firebase"), import("firebase/firestore")]);
      await setDoc(doc(db, "users", usuario.uid), { progresoVisa: nuevas }, { merge: true });
    } catch {
      setLocal(vistas);
    }
  };

  return { vistas, vista, actual, porcentaje, marcar };
}

export const rutaClase = (n: number) => `/portal/programas/proceso-de-visa/clase-${n}`;
