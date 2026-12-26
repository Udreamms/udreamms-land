"use client";

import { useEffect, useState } from "react";
import PantallaCuenta, { estilos as e } from "./PantallaCuenta";
import { mensajeError, recuperarClave } from "./cuenta";

export default function RecuperarClave() {
  const [correo, setCorreo] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");
  const [reenviado, setReenviado] = useState(false);

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("correo");
    if (c) setCorreo(c);
  }, []);

  async function enviar(ev?: React.FormEvent) {
    ev?.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      setError("Escribe un correo válido.");
      return;
    }
    setOcupado(true);
    setError("");
    try {
      await recuperarClave(correo);
      if (enviado) setReenviado(true);
      setEnviado(true);
    } catch (err) {
      setError(mensajeError(err));
    } finally {
      setOcupado(false);
    }
  }

  const volver = `/crear-cuenta?mode=login`;

  if (enviado)
    return (
      <PantallaCuenta>
        <div style={e.icono} aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
        </div>
        <h1 style={e.titulo}>Revisa tu correo</h1>
        <p style={e.texto}>
          Te enviamos un enlace a <strong style={{ color: "#2A1418" }}>{correo.trim()}</strong> para crear tu nueva contraseña. Si no lo ves en unos minutos, revisa spam o promociones.
        </p>
        {reenviado && <p style={{ ...e.texto, color: "#4A111D", fontWeight: 600 }}>Listo, te lo enviamos de nuevo.</p>}
        {error && <p style={e.error}>{error}</p>}
        <a href={volver} style={{ ...e.boton, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>Volver a iniciar sesión</a>
        <button type="button" onClick={() => enviar()} disabled={ocupado} style={e.botonSecundario}>
          {ocupado ? "Enviando…" : "Reenviar el correo"}
        </button>
        <button type="button" onClick={() => { setEnviado(false); setReenviado(false); }} style={{ ...e.enlace, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>
          Usar otro correo
        </button>
      </PantallaCuenta>
    );

  return (
    <PantallaCuenta>
      <h1 style={e.titulo}>¿Olvidaste tu contraseña?</h1>
      <p style={e.texto}>Escribe el correo de tu cuenta y te enviamos un enlace para crear una nueva.</p>
      <form onSubmit={enviar} noValidate style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <label style={e.etiqueta}>
          Correo
          <input type="email" value={correo} onChange={(x) => setCorreo(x.target.value)} placeholder="tu@correo.com" autoComplete="email" style={e.campo} />
        </label>
        {error && <p style={e.error}>{error}</p>}
        <button type="submit" disabled={ocupado} style={{ ...e.boton, opacity: ocupado ? 0.7 : 1 }}>
          {ocupado ? "Enviando…" : "Enviar enlace"}
        </button>
      </form>
      <a href={volver} style={e.enlace}>Volver a iniciar sesión</a>
    </PantallaCuenta>
  );
}
