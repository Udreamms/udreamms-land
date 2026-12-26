"use client";

import { useState } from "react";
import { Nombre, Inicial, useSesion } from "@/ui2027/portal/Sesion";
import { rutaVisible } from "@/config/interruptores";
import "./Contactanos.css";

/*
 * Perfil del estudiante. No tiene tablero en el lienzo: usa el menú y los estilos
 * de Contáctanos (estilo 2027), como se acordó.
 */

const tarjeta = { display: "flex", flexDirection: "column" as const, gap: "16px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "26px", padding: "30px", maxWidth: "640px" };
const etiqueta = { display: "flex", flexDirection: "column" as const, gap: "8px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: 600, color: "#2A1418" };
const campo = { boxSizing: "border-box" as const, width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" };
const boton = { alignSelf: "flex-start" as const, border: "none", cursor: "pointer", background: "#4A111D", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: 600, borderRadius: "999px", padding: "13px 22px" };
const botonClaro = { ...boton, background: "#F8CCD7", color: "#4A111D" };
const nota = { margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" };

export default function Perfil() {
  const { usuario, perfil, salir, demo } = useSesion();
  const [nombre, setNombre] = useState<string>(demo ? "Roosevelt" : perfil?.displayName || usuario?.displayName || "");
  const [aviso, setAviso] = useState("");

  const guardar = async () => {
    if (!usuario || !nombre.trim()) return;
    try {
      const [{ db }, { updateProfile }, { doc, updateDoc }] = await Promise.all([
        import("@/lib/firebase"),
        import("firebase/auth"),
        import("firebase/firestore"),
      ]);
      await updateProfile(usuario, { displayName: nombre.trim() });
      await updateDoc(doc(db, "users", usuario.uid), { displayName: nombre.trim() });
      setAviso("Guardamos tu nombre.");
    } catch {
      setAviso("No pudimos guardar. Inténtalo de nuevo.");
    }
  };

  const cambiarClave = async () => {
    if (!usuario?.email) return;
    try {
      const [{ auth }, { sendPasswordResetEmail }] = await Promise.all([import("@/lib/firebase"), import("firebase/auth")]);
      await sendPasswordResetEmail(auth, usuario.email);
      setAviso("Te enviamos un correo para cambiar tu contraseña.");
    } catch {
      setAviso("No pudimos enviar el correo. Inténtalo de nuevo.");
    }
  };

  return (
    <div className="dc-Contactanos">
      <div style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "#FBF6F4", fontFamily: "Jost, Helvetica, sans-serif", color: "#2A1418" }}>
        <aside style={{ flex: "1 1 248px", maxWidth: "280px", background: "#2A1418", color: "#FBF6F4", padding: "28px 18px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 10px" }}>
            <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "34px", height: "34px", flex: "none" }}>
              <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
              <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
            </svg>
            <span style={{ fontWeight: "500", fontSize: "15px", letterSpacing: "0.26em" }}>
              UDREAMMS
            </span>
          </div>
          <nav aria-label="Menú principal" style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "16px", fontWeight: "500" }}>
            {" "}
            <a href={"/portal"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
              </svg>
              Inicio
            </a>
            {" "}
            <a href={"/portal/mi-proceso"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 4h6l1 2h3v15H5V6h3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              Mi proceso
            </a>
            {" "}
            <a href={"/portal/programas/proceso-de-visa"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M10 9l5 3-5 3z" />
              </svg>
              Mis programas
            </a>
            {" "}
            <a href={"/portal/libro"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
                <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
                <path d="M9 8h7" />
              </svg>
              Mi libro digital
            </a>
            {" "}
            {rutaVisible("/portal/siguiente-nivel") && (
              <a href={"/portal/siguiente-nivel"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
                </svg>
                Siguiente nivel
              </a>
            )}
            {" "}
            <a href={"/portal/recomienda"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
                <path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1zM12 7c1.5-3 5-3 5-1s-3 1-5 1z" />
              </svg>
              Recomienda y gana
            </a>
            {" "}
            <a href={"/portal/contacto"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
              </svg>
              Contáctanos
            </a>
            {" "}
          </nav>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {" "}
            <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#C79AA2", padding: "0 14px 6px" }}>
              PRÓXIMAMENTE
            </span>
            {" "}
            <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", fontSize: "15px", color: "#E9CFD3" }}>
              Udreamms+
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="#C79AA2" strokeWidth="2" strokeLinecap="round">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
            {!rutaVisible("/portal/siguiente-nivel") && (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", fontSize: "15px", color: "#E9CFD3" }}>
                Siguiente nivel
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="#C79AA2" strokeWidth="2" strokeLinecap="round">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
            )}
            {!rutaVisible("/portal/programas/vida-en-estados-unidos") && (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", fontSize: "15px", color: "#E9CFD3" }}>
                Vida de estudiante
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "15px", height: "15px" }} fill="none" stroke="#C79AA2" strokeWidth="2" strokeLinecap="round">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
            )}
            {" "}
          </div>
          <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "12px", padding: "14px", borderTop: "1px solid rgba(251,246,244,0.14)" }}>
            {" "}
            <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#4A111D", border: "2px solid #F8CCD7", boxSizing: "border-box", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "14px" }}>
              <Inicial />
            </span>
            {" "}
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "15px", fontWeight: "500" }}>
                <Nombre />
              </span>
              <a href={"/portal/perfil"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                Mi perfil
              </a>
              <a href={"/portal/recomienda"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7" }}>
                Mi enlace de referido
              </a>
            </span>
            {" "}
          </div>
        </aside>
        <main style={{ flex: "999 1 640px", minWidth: "0", padding: "40px 48px 64px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px", maxWidth: "1240px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A" }}>MI CUENTA</span>
            <h1 style={{ margin: "0", fontSize: "44px", fontWeight: "500", lineHeight: "1.05" }}>Mi perfil</h1>
          </div>
          <div style={tarjeta}>
            <label style={etiqueta}>
              Nombre
              <input style={campo} value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" />
            </label>
            <label style={etiqueta}>
              Correo
              <input style={{ ...campo, background: "#FBF6F4" }} value={demo ? "roosevelt@correo.com" : usuario?.email || ""} readOnly />
            </label>
            <button type="button" style={boton} onClick={guardar}>Guardar cambios</button>
          </div>
          <div style={tarjeta}>
            <p style={nota}>¿Quieres cambiar tu contraseña? Te enviamos un correo con un enlace.</p>
            <button type="button" style={botonClaro} onClick={cambiarClave}>Cambiar contraseña</button>
          </div>
          {aviso && <p role="status" style={{ ...nota, color: "#4A111D", fontWeight: 600 }}>{aviso}</p>}
          <button type="button" onClick={salir} style={{ ...botonClaro, background: "transparent", border: "1.5px solid #EBD9D6" }}>Cerrar sesión</button>
        </main>
      </div>
    </div>
  );
}
