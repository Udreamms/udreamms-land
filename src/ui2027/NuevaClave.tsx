"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PantallaCuenta, { estilos as e } from "./PantallaCuenta";
import { correoDelCodigo, guardarClaveNueva, mensajeError } from "./cuenta";

export default function NuevaClave() {
  const router = useRouter();
  const [codigo, setCodigo] = useState("");
  const [correo, setCorreo] = useState("");
  const [estado, setEstado] = useState<"revisando" | "listo" | "invalido" | "guardado">("revisando");
  const [clave, setClave] = useState("");
  const [repetir, setRepetir] = useState("");
  const [error, setError] = useState("");
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get("codigo") || q.get("oobCode") || "";
    setCodigo(c);
    if (!c) return setEstado("invalido");
    correoDelCodigo(c)
      .then((m) => { setCorreo(m); setEstado("listo"); })
      .catch((err) => { setError(mensajeError(err)); setEstado("invalido"); });
  }, []);

  async function guardar(ev: React.FormEvent) {
    ev.preventDefault();
    if (clave.length < 8) return setError("La contraseña debe tener mínimo 8 caracteres.");
    if (clave !== repetir) return setError("Las contraseñas no coinciden.");
    setOcupado(true);
    setError("");
    try {
      await guardarClaveNueva(codigo, correo, clave);
      setEstado("guardado");
      setTimeout(() => router.push("/portal"), 1800);
    } catch (err) {
      setError(mensajeError(err));
      setOcupado(false);
    }
  }

  if (estado === "revisando")
    return (
      <PantallaCuenta>
        <p style={e.texto}>Revisando tu enlace…</p>
      </PantallaCuenta>
    );

  if (estado === "invalido")
    return (
      <PantallaCuenta>
        <h1 style={e.titulo}>Este enlace ya no sirve</h1>
        <p style={e.texto}>El enlace venció o ya se usó. Pide uno nuevo y úsalo dentro de la primera hora.</p>
        <a href="/recuperar-clave" style={{ ...e.boton, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>Pedir un enlace nuevo</a>
      </PantallaCuenta>
    );

  if (estado === "guardado")
    return (
      <PantallaCuenta>
        <div style={e.icono} aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
        </div>
        <h1 style={e.titulo}>Tu contraseña está lista</h1>
        <p style={e.texto}>Te estamos llevando a tu portal…</p>
      </PantallaCuenta>
    );

  return (
    <PantallaCuenta>
      <h1 style={e.titulo}>Crea tu nueva contraseña</h1>
      <p style={e.texto}>Para la cuenta <strong style={{ color: "#2A1418" }}>{correo}</strong>.</p>
      <form onSubmit={guardar} noValidate style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <label style={e.etiqueta}>
          Nueva contraseña
          <input type="password" value={clave} onChange={(x) => setClave(x.target.value)} placeholder="Mínimo 8 caracteres" autoComplete="new-password" style={e.campo} />
        </label>
        <label style={e.etiqueta}>
          Confirma tu contraseña
          <input type="password" value={repetir} onChange={(x) => setRepetir(x.target.value)} placeholder="Escríbela otra vez" autoComplete="new-password" style={e.campo} />
        </label>
        {error && <p style={e.error}>{error}</p>}
        <button type="submit" disabled={ocupado} style={{ ...e.boton, opacity: ocupado ? 0.7 : 1 }}>
          {ocupado ? "Guardando…" : "Guardar y entrar"}
        </button>
      </form>
    </PantallaCuenta>
  );
}
