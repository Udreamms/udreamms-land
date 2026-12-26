"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useSesion } from "./Sesion";
import { accesoPorPerfil, type Acceso } from "./accesoPlan";
import { Felicidades, useMarcarVisa } from "./VisaAprobada";

type Seccion = keyof Acceso;

const TEXTOS: Record<Seccion, { titulo: string; texto: string; boton: string; enlace: string; marcaVisa?: boolean }> = {
  proceso: {
    titulo: "Mi proceso no está en tu plan",
    texto: "Con el plan Esencial, un agente de Udreamms hace el trámite contigo y tú sigues cada etapa desde aquí.",
    boton: "Mejorar mi plan",
    enlace: "/#planes",
  },
  programa: {
    titulo: "Mis programas no está en tu plan",
    texto: "Con el plan Hazlo tú tienes las 8 lecciones en video de todo el proceso de tu visa F-1, actualizadas 2027.",
    boton: "Mejorar mi plan",
    enlace: "/#planes",
  },
  libro: {
    titulo: "Mi libro digital no está en tu plan",
    texto: "Compra el libro y tenlo aquí, con los videos de cada capítulo y el plan de 30 días imprimible. Si ya lo compraste, entra con el mismo correo de tu compra.",
    boton: "Comprar el libro · $9.99",
    enlace: "/libro#comprar",
  },
  vida: {
    titulo: "Vida de estudiante se abre con tu visa aprobada",
    texto: "Cuéntanos y abre gratis el comienzo de Vida de estudiante.",
    boton: "¡Me aprobaron la visa!",
    enlace: "",
    marcaVisa: true,
  },
  vidaCompleta: {
    titulo: "Esta lección es del plan Llegada",
    texto: "Con Llegada te ayudamos con tu vivienda, tu banco y tu licencia, y tienes mentoría 1 a 1 tu primer mes.",
    boton: "Conocer el plan Llegada",
    enlace: "/#planes",
  },
};

let sincronizado: Promise<void> | null = null;

/**
 * Muestra la sección solo si el plan la incluye. Si no, la deja ver borrosa detrás de un aviso
 * con el botón para mejorar el plan. Antes de bloquear, revisa en el servidor (pagos de Stripe
 * que no se hayan aplicado y expedientes de la plataforma anterior).
 */
export default function PuertaPlan({ seccion, children, vistaPrevia }: { seccion: Seccion; children: ReactNode; vistaPrevia?: ReactNode }) {
  const { perfil, usuario, demo } = useSesion();
  // Solo en desarrollo local (modo demo): ?bloqueado muestra el aviso para revisar el diseño.
  const [verBloqueo, setVerBloqueo] = useState(false);
  useEffect(() => {
    if (demo) setVerBloqueo(new URLSearchParams(window.location.search).has("bloqueado"));
  }, [demo]);
  const porPerfil = (demo && !verBloqueo) || (perfil !== null && accesoPorPerfil(perfil)[seccion]);
  const [servidor, setServidor] = useState<"revisando" | "si" | "no">("revisando");
  const visa = useMarcarVisa();

  useEffect(() => {
    if (demo || porPerfil || perfil === null || !usuario) return;
    let vivo = true;
    (async () => {
      try {
        const t = await usuario.getIdToken();
        sincronizado ??= fetch("/api/portal/sincronizar-compras", { method: "POST", headers: { Authorization: `Bearer ${t}` } })
          .then(() => undefined)
          .catch(() => undefined);
        await sincronizado;
        const r = await fetch("/api/portal/acceso", { headers: { Authorization: `Bearer ${t}` } });
        const a = r.ok ? await r.json() : {};
        if (vivo) setServidor(a?.[seccion] ? "si" : "no");
      } catch {
        if (vivo) setServidor("no");
      }
    })();
    return () => {
      vivo = false;
    };
  }, [demo, porPerfil, perfil, usuario, seccion]);

  if (visa.estado === "listo")
    return (
      <>
        {children}
        <Felicidades irAVida={false} alCerrar={visa.cerrar} />
      </>
    );
  if (porPerfil || servidor === "si") return <>{children}</>;
  if (!verBloqueo && (perfil === null || servidor === "revisando"))
    return <div style={{ minHeight: "100vh", background: "#FBF6F4" }} aria-busy="true" />;

  const t = TEXTOS[seccion];
  return (
    <>
      <div aria-hidden="true" style={{ filter: "blur(6px)", pointerEvents: "none", userSelect: "none", maxHeight: "100vh", overflow: "hidden" }}>
        {vistaPrevia ?? children}
      </div>
      <div role="dialog" aria-modal="true" aria-labelledby="puerta-plan-titulo" style={{ position: "fixed", inset: 0, zIndex: 60, background: "rgba(42,20,24,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", boxSizing: "border-box", fontFamily: "Inter, system-ui, sans-serif" }}>
        <div style={{ width: "100%", maxWidth: "440px", background: "#FFFFFF", borderRadius: "24px", padding: "32px 28px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", boxShadow: "0 24px 60px rgba(42,20,24,0.25)", color: "#2A1418" }}>
          <div aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center", color: "#4A111D" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
          </div>
          <h2 id="puerta-plan-titulo" style={{ margin: 0, fontFamily: "Jost, Helvetica, sans-serif", fontWeight: 500, fontSize: "28px", lineHeight: 1.15 }}>{t.titulo}</h2>
          <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.55, color: "#5A4448" }}>{t.texto}</p>
          {t.marcaVisa ? (
            <button type="button" onClick={visa.marcar} disabled={visa.estado === "enviando"} style={{ height: "54px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: 600, fontFamily: "inherit", cursor: "pointer", opacity: visa.estado === "enviando" ? 0.7 : 1 }}>
              {t.boton}
            </button>
          ) : (
            <a href={t.enlace} style={{ height: "54px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>{t.boton}</a>
          )}
          {visa.estado === "error" && <p style={{ margin: 0, fontSize: "14px", color: "#A0182F" }}>No pudimos completar esto. Inténtalo de nuevo.</p>}
          <a href="/portal" style={{ fontSize: "14px", fontWeight: 600, color: "#4A111D", textDecoration: "none", textAlign: "center" }}>Volver al inicio</a>
        </div>
      </div>
    </>
  );
}
