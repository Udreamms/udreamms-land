"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "firebase/auth";

/**
 * Sesión del estudiante en la plataforma 2027.
 * Usa el mismo Firebase Auth y el mismo documento `users/{uid}` que la plataforma anterior.
 * Si no hay sesión, manda a /crear-cuenta?mode=login.
 *
 * Solo en desarrollo local (npm run dev) y con NEXT_PUBLIC_PORTAL_DEMO=1 se puede ver
 * la plataforma sin entrar, para revisar el diseño. En Vercel eso nunca aplica.
 */

type Sesion = {
  usuario: User | null;
  perfil: Record<string, any> | null;
  demo: boolean;
  salir: () => Promise<void>;
};

const Contexto = createContext<Sesion>({ usuario: null, perfil: null, demo: false, salir: async () => {} });

export const useSesion = () => useContext(Contexto);

const DEMO = process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_PORTAL_DEMO === "1";

export default function SesionPortal({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<"cargando" | "listo">(DEMO ? "listo" : "cargando");
  const [usuario, setUsuario] = useState<User | null>(null);
  const [perfil, setPerfil] = useState<Record<string, any> | null>(null);

  useEffect(() => {
    if (DEMO) return;
    let salirPerfil: (() => void) | undefined;
    let salirAuth: (() => void) | undefined;
    let vivo = true;
    (async () => {
      try {
        const [{ auth, db }, { onAuthStateChanged }, { doc, onSnapshot }] = await Promise.all([
          import("@/lib/firebase"),
          import("firebase/auth"),
          import("firebase/firestore"),
        ]);
        if (!vivo) return;
        salirAuth = onAuthStateChanged(auth, (u) => {
          salirPerfil?.();
          if (!u) {
            const vuelta = encodeURIComponent(window.location.pathname);
            window.location.replace(`/crear-cuenta?mode=login&next=${vuelta}`);
            return;
          }
          setUsuario(u);
          salirPerfil = onSnapshot(
            doc(db, "users", u.uid),
            (s) => setPerfil(s.exists() ? s.data() : {}),
            () => setPerfil({}),
          );
          setEstado("listo");
          // Igual que antes: aplica compras pendientes hechas con Stripe antes de crear la cuenta.
          u.getIdToken()
            .then((t) => fetch("/api/payments/apply-pending", { method: "POST", headers: { Authorization: `Bearer ${t}` } }))
            .catch(() => {});
        });
      } catch {
        window.location.replace("/crear-cuenta?mode=login");
      }
    })();
    return () => {
      vivo = false;
      salirAuth?.();
      salirPerfil?.();
    };
  }, []);

  const salir = async () => {
    const [{ auth }, { signOut }] = await Promise.all([import("@/lib/firebase"), import("firebase/auth")]);
    await signOut(auth);
    window.location.replace("/");
  };

  if (estado === "cargando") {
    return <div style={{ minHeight: "100vh", background: "#FBF6F4" }} aria-busy="true" />;
  }
  return <Contexto.Provider value={{ usuario, perfil, demo: DEMO, salir }}>{children}</Contexto.Provider>;
}

/** Nombre del estudiante: primer nombre de su perfil o de su cuenta. */
export function nombreDe(perfil: Record<string, any> | null, usuario: User | null): string {
  const completo = perfil?.displayName || perfil?.name || usuario?.displayName || usuario?.email?.split("@")[0] || "";
  return String(completo).trim().split(/\s+/)[0] || "";
}

export function Nombre() {
  const { perfil, usuario, demo } = useSesion();
  return <>{demo ? "Roosevelt" : nombreDe(perfil, usuario)}</>;
}

export function Inicial() {
  const { perfil, usuario, demo } = useSesion();
  return <>{(demo ? "R" : nombreDe(perfil, usuario).charAt(0)).toUpperCase()}</>;
}
