import SesionPortal from "@/ui2027/portal/Sesion";

/** Plataforma del estudiante: solo con sesión iniciada. */
export default function LayoutPortal({ children }: { children: React.ReactNode }) {
  return <SesionPortal>{children}</SesionPortal>;
}
