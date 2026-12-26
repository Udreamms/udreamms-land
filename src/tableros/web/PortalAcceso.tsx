"use client";

import AvisoFlotante from "@/ui2027/AvisoFlotante";
import { DCLogic, css, useDC } from "@/ui2027/dc";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { avisar, camposDe, crearCuenta, destinoTrasEntrar, entrar, mensajeError, recuperarClave } from "@/ui2027/cuenta";
import "./PortalAcceso.css";

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) {
super(props);
this.state = { mode: 'signup' };
}
renderVals() {
const on = 'height: 46px; border: none; border-radius: 999px; background: #4A111D; color: #FBF6F4; font-size: 15px; font-weight: 600; font-family: inherit; cursor: pointer';
const off = 'height: 46px; border: none; border-radius: 999px; background: transparent; color: #4A111D; font-size: 15px; font-weight: 600; font-family: inherit; cursor: pointer';
const signup = this.state.mode === 'signup';
return {
isSignup: signup,
isLogin: !signup,
signupTab: signup ? on : off,
loginTab: signup ? off : on,
toSignup: () => this.setState({ mode: 'signup' }),
toLogin: () => this.setState({ mode: 'login' })
};
}
}

export default function PortalAcceso() {
  const router = useRouter();
  const [ocupado, setOcupado] = useState(false);
  const [aviso, setAviso] = useState("");

  async function ejecutar(boton: HTMLElement, accion: (c: ReturnType<typeof camposDe>) => Promise<void>) {
    const c = camposDe(boton);
    for (const campo of [c.nombre, c.correo, c.clave]) if (campo && !campo.reportValidity()) return;
    setOcupado(true);
    try {
      await accion(c);
      router.push(destinoTrasEntrar());
    } catch (e: any) {
      setOcupado(false);
      if (e?.code === "auth/email-already-in-use") {
        // Ya tiene cuenta: lo llevamos a "Iniciar sesión" con su correo escrito.
        const correo = c.correo?.value || "";
        const tablero = c.correo?.closest(".dc-PortalAcceso, .dc-PortalAccesoCelular");
        v.toLogin();
        setTimeout(() => {
          const campo = tablero?.querySelector<HTMLInputElement>('input[type="email"]');
          if (campo && !campo.value) campo.value = correo;
        }, 50);
        setAviso("Este correo ya tiene una cuenta. Entra con tu contraseña. Si no la recuerdas, toca «¿Olvidaste tu contraseña?» y te mandamos un correo para crear una nueva.");
        return;
      }
      avisar(c.correo, mensajeError(e));
    }
  }
  const alCrear = (e: React.MouseEvent<HTMLElement>) =>
    ejecutar(e.currentTarget, (c) => crearCuenta(c.nombre?.value || "", c.correo!.value, c.clave!.value));
  const alEntrar = (e: React.MouseEvent<HTMLElement>) => ejecutar(e.currentTarget, (c) => entrar(c.correo!.value, c.clave!.value));
  async function alRecuperar(e: React.MouseEvent<HTMLElement>) {
    e.preventDefault();
    const c = camposDe(e.currentTarget);
    if (!c.correo || !c.correo.value.trim()) {
      setAviso("Escribe tu correo arriba y vuelve a tocar «¿Olvidaste tu contraseña?».");
      c.correo?.focus();
      return;
    }
    if (!c.correo.reportValidity()) return;
    try {
      await recuperarClave(c.correo.value);
      setAviso(`Listo. Si ${c.correo.value.trim()} tiene una cuenta, te llega un correo para crear una nueva contraseña. Llega de noreply@udreamms-platform-1.firebaseapp.com; si no lo ves en unos minutos, revisa spam o promociones.`);
    } catch (err) {
      console.error("recuperarClave", (err as any)?.code, (err as any)?.message);
      setAviso(mensajeError(err));
    }
  }
  const v: any = useDC(Logica);
  // Enlaces viejos como /login?mode=login abren directo "Iniciar sesión".
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("mode") === "login") v.toLogin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="dc-PortalAcceso">
      <AvisoFlotante texto={aviso} alCerrar={() => setAviso("")} />
      <div style={{ width: "100%", minHeight: "900px", display: "flex", flexWrap: "wrap", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px" }}>
        <div style={{ flex: "1 1 560px", background: "#4A111D", color: "#FBF6F4", padding: "48px 64px 56px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "48px" }}>
          {" "}
          <a href={"/"} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "12px", color: "#FBF6F4", alignSelf: "flex-start" }} aria-label="Udreamms, ir al inicio">
            <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "40px", height: "40px", flex: "none" }}>
              <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#FBF6F4" strokeWidth="20" strokeLinecap="round" />
              <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
            </svg>
            <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "18px", letterSpacing: "0.28em", lineHeight: "1", color: "#FBF6F4" }}>
              UDREAMMS
            </span>
          </a>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "520px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#FFFFFF" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }}></span>
              Portal del estudiante
            </div>
            <h1 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "60px", lineHeight: "1.04", letterSpacing: "-1.6px", color: "#FFFFFF" }}>
              {"Tu aula virtual "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
                Udreamms
              </em>
            </h1>
            <p style={{ fontSize: "19px", lineHeight: "1.55", color: "#F6E6E3" }}>
              Todo para venir a estudiar a Estados Unidos y crecer mientras estás aquí, en un solo lugar.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "17px", lineHeight: "1.45", color: "#FBF6F4" }}>
              {" "}
              <span style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.5em" }}></span>
                <span>
                  Sigue cada paso de tu proceso de visa
                </span>
              </span>
              {" "}
              <span style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.5em" }}></span>
                <span>
                  Videos paso a paso de los trámites esenciales
                </span>
              </span>
              {" "}
              <span style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.5em" }}></span>
                <span>
                  Entrevistas con directores de escuelas
                </span>
              </span>
              {" "}
              <span style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.5em" }}></span>
                <span>
                  Herramientas para tu etapa de estudiante internacional
                </span>
              </span>
              {" "}
              <span style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "0.5em" }}></span>
                <span>
                  Una comunidad de estudiantes como tú
                </span>
              </span>
              {" "}
            </div>
          </div>
          {" "}
          <span style={{ fontSize: "14px", color: "#F6E6E3" }}>
            © 2027 Udreamms
          </span>
          {" "}
        </div>
        <div style={{ flex: "1 1 560px", padding: "56px 64px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: "100%", maxWidth: "460px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "28px", padding: "36px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "22px", boxShadow: "0 24px 60px rgba(74,17,29,0.08)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", background: "#FBF6F4", border: "1px solid #EBD9D6", borderRadius: "999px", padding: "5px" }}>
              <button type="button" onClick={v.toSignup} style={css(v.signupTab)}>
                Crear cuenta
              </button>
              <button type="button" onClick={v.toLogin} style={css(v.loginTab)}>
                Iniciar sesión
              </button>
            </div>
            {v.isSignup && (<>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "30px", lineHeight: "1.1" }}>
                    Crea tu cuenta
                  </h2>
                  <p style={{ fontSize: "15px", color: "#5A4448" }}>
                    Toma menos de un minuto.
                  </p>
                </div>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#2A1418" }}>
                  Nombre completo
                  <input type="text" placeholder="Tu nombre" autoComplete="name" required minLength={2} style={{ height: "52px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#2A1418" }}>
                  Correo
                  <input type="email" placeholder="tu@correo.com" autoComplete="email" required style={{ height: "52px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#2A1418" }}>
                  Contraseña
                  <input type="password" placeholder="Mínimo 8 caracteres" required minLength={8} autoComplete="new-password" style={{ height: "52px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                <button type="button" onClick={alCrear} disabled={ocupado} style={{ height: "54px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: "600", fontFamily: "inherit", cursor: "pointer" }}>
                  Crear mi cuenta
                </button>
                <p style={{ fontSize: "13px", lineHeight: "1.5", color: "#5A4448", textAlign: "center" }}>
                  {"Al crear tu cuenta aceptas nuestra "}
                  <a href={"/privacidad"}>
                    Política de privacidad
                  </a>
                  .
                </p>
              </div>
            </>)}
            {v.isLogin && (<>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "30px", lineHeight: "1.1" }}>
                    Qué bueno verte de nuevo
                  </h2>
                  <p style={{ fontSize: "15px", color: "#5A4448" }}>
                    Entra para seguir con tu proceso.
                  </p>
                </div>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#2A1418" }}>
                  Correo
                  <input type="email" placeholder="tu@correo.com" autoComplete="email" required style={{ height: "52px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#2A1418" }}>
                  Contraseña
                  <input type="password" placeholder="Tu contraseña" required autoComplete="current-password" style={{ height: "52px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                {" "}
                <a href={"#"} onClick={alRecuperar} style={{ alignSelf: "flex-end", fontSize: "14px", fontWeight: "600", textDecoration: "none" }}>
                  ¿Olvidaste tu contraseña?
                </a>
                {" "}
                <button type="button" onClick={alEntrar} disabled={ocupado} style={{ height: "54px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: "600", fontFamily: "inherit", cursor: "pointer" }}>
                  Entrar a mi portal
                </button>
              </div>
            </>)}
            <div style={{ borderTop: "1px solid #EBD9D6", paddingTop: "18px", fontSize: "14px", lineHeight: "1.5", color: "#5A4448", textAlign: "center" }}>
              {"¿Todavía no empiezas tu proceso? "}
              <a href={"/#evaluacion"} style={{ fontWeight: "600", textDecoration: "none" }}>
                Agenda tu asesoría gratis
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
