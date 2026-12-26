"use client";

import { DCLogic, useDC } from "@/ui2027/dc";
import "./Referidos.css";

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) { super(props); this.state = { sent: false, copied: false }; }
renderVals() {
return {
notSent: !this.state.sent,
sent: this.state.sent,
send: () => this.setState({ sent: true }),
copyLabel: this.state.copied ? 'Copiado' : 'Copiar',
copy: () => this.setState({ copied: true })
};
}
}

export default function Referidos() {
  const v: any = useDC(Logica);
  return (
    <div className="dc-Referidos">
      <div style={{ width: "100%", minHeight: "960px", display: "flex", flexWrap: "wrap", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px" }}>
        <div style={{ flex: "1 1 620px", background: "#4A111D", color: "#FBF6F4", padding: "48px 64px 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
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
          <div style={{ display: "flex", flexDirection: "column", gap: "22px", maxWidth: "580px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: "600", letterSpacing: "1.4px", textTransform: "uppercase", color: "#FFFFFF" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7" }}></span>
              Oportunidades Udreamms
            </div>
            <h1 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "56px", lineHeight: "1.04", letterSpacing: "-1.4px", color: "#FFFFFF" }}>
              {"Recomienda y "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.08em", color: "#F8CCD7" }}>
                gana.
              </em>
            </h1>
            <p style={{ fontSize: "19px", lineHeight: "1.55", color: "#F6E6E3" }}>
              ¿Conoces a alguien que sueña con estudiar en Estados Unidos? Compártele tu enlace. Ganan los dos.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "16px 18px", borderRadius: "16px", background: "rgba(255,255,255,0.06)", border: "1px solid #6A1E2D" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#F8CCD7" }}>
                  Si tu amigo elige Hazlo tú
                </span>
                <span style={{ fontSize: "16px", lineHeight: "1.5", color: "#FBF6F4" }}>
                  {"Tu amigo recibe "}
                  <b>
                    $10 de descuento
                  </b>
                  {" y tú ganas "}
                  <b>
                    $10
                  </b>
                  .
                </span>
                <span style={{ fontSize: "13px", lineHeight: "1.45", color: "#F6E6E3" }}>
                  Con 3 amigos en Hazlo tú, te regalamos Vida en EE. UU. (próximamente).
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "16px 18px", borderRadius: "16px", background: "rgba(255,255,255,0.06)", border: "1px solid #6A1E2D" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#F8CCD7" }}>
                  Si elige Esencial o Llegada
                </span>
                <span style={{ fontSize: "16px", lineHeight: "1.5", color: "#FBF6F4" }}>
                  {"Tu amigo recibe "}
                  <b>
                    $50 de descuento
                  </b>
                  {" y tú ganas "}
                  <b>
                    $50
                  </b>
                  .
                </span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "12px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px", color: "#F8CCD7" }}>
                  01
                </span>
                <span style={{ fontSize: "15px", fontWeight: "600", color: "#FBF6F4" }}>
                  Crea tu enlace
                </span>
                <span style={{ fontSize: "13px", lineHeight: "1.45", color: "#F6E6E3" }}>
                  Toma menos de un minuto.
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px", color: "#F8CCD7" }}>
                  02
                </span>
                <span style={{ fontSize: "15px", fontWeight: "600", color: "#FBF6F4" }}>
                  Compártelo
                </span>
                <span style={{ fontSize: "13px", lineHeight: "1.45", color: "#F6E6E3" }}>
                  Por WhatsApp, Instagram o donde quieras.
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "26px", color: "#F8CCD7" }}>
                  03
                </span>
                <span style={{ fontSize: "15px", fontWeight: "600", color: "#FBF6F4" }}>
                  Gana
                </span>
                <span style={{ fontSize: "13px", lineHeight: "1.45", color: "#F6E6E3" }}>
                  Te pagamos cuando tu amigo completa su compra.
                </span>
              </div>
            </div>
          </div>
          <p style={{ marginTop: "auto", paddingTop: "18px", borderTop: "1px solid #6A1E2D", fontSize: "12px", lineHeight: "1.6", color: "#D9B8BE" }}>
            {"Udreamms es una agencia privada de asesoría educativa. No es una entidad del gobierno de Estados Unidos ni de ningún consulado. La decisión final sobre tu visa siempre es del cónsul. "}
            <a href={"/privacidad"} style={{ color: "#F6E6E3" }}>
              Privacidad
            </a>
            {" · "}
            <a href={"/terminos"} style={{ color: "#F6E6E3" }}>
              Términos
            </a>
          </p>
        </div>
        <div style={{ flex: "1 1 520px", padding: "56px 64px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: "100%", maxWidth: "460px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "28px", padding: "36px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "18px", boxShadow: "0 24px 60px rgba(74,17,29,0.08)" }}>
            {v.notSent && (<>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "30px", lineHeight: "1.1" }}>
                    Crea tu enlace
                  </h2>
                  <p style={{ fontSize: "15px", color: "#5A4448" }}>
                    Te creamos también tu cuenta gratis en la plataforma, para que veas a quién invitaste y cuánto llevas ganado.
                  </p>
                </div>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#2A1418" }}>
                  Nombre completo
                  <input type="text" placeholder="Tu nombre" style={{ height: "52px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#2A1418" }}>
                  WhatsApp
                  <input type="tel" placeholder={"+57 300 000 0000"} style={{ height: "52px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#2A1418" }}>
                  Correo
                  <input type="email" placeholder="tu@correo.com" style={{ height: "52px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", background: "#FFFFFF", color: "#2A1418" }} />
                </label>
                <button type="button" onClick={v.send} style={{ height: "54px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "16px", fontWeight: "600", fontFamily: "inherit", cursor: "pointer" }}>
                  Quiero mi enlace
                </button>
                <p style={{ fontSize: "13px", lineHeight: "1.5", color: "#5A4448", textAlign: "center" }}>
                  {"Al registrarte aceptas nuestra "}
                  <a href={"/privacidad"}>
                    Política de privacidad
                  </a>
                  {" y las "}
                  <a href={"/terminos"}>
                    condiciones del programa
                  </a>
                  .
                </p>
              </div>
            </>)}
            {v.sent && (<>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h2 style={{ fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "500", fontSize: "30px", lineHeight: "1.1" }}>
                    ¡Listo! Este es tu enlace
                  </h2>
                  <p style={{ fontSize: "15px", color: "#5A4448" }}>
                    Compártelo con quien sueña con estudiar en Estados Unidos.
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", border: "1.5px dashed #99182A", borderRadius: "12px", padding: "6px 6px 6px 14px", background: "#FBF6F4" }}>
                  <span style={{ flex: "1", fontSize: "15px", fontWeight: "600", color: "#4A111D", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    udreamms.com/r/diego
                  </span>
                  <button type="button" onClick={v.copy} style={{ height: "40px", padding: "0 16px", border: "none", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontSize: "14px", fontWeight: "600", fontFamily: "inherit", cursor: "pointer" }}>
                    {v.copyLabel}
                  </button>
                </div>
                {" "}
                <a href={"https://wa.me/?text=Mira,%20con%20este%20enlace%20tienes%20descuento%20para%20sacar%20tu%20visa%20de%20estudiante%20con%20Udreamms"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "999px", background: "#F8CCD7", color: "#4A111D", textDecoration: "none", fontSize: "16px", fontWeight: "600" }}>
                  Compartir por WhatsApp
                </a>
                {" "}
                <a href={"/crear-cuenta"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "50px", borderRadius: "999px", border: "1.5px solid #4A111D", color: "#4A111D", textDecoration: "none", fontSize: "15px", fontWeight: "600" }}>
                  Ver mi panel en la plataforma
                </a>
                {" "}
                <p style={{ fontSize: "13px", lineHeight: "1.5", color: "#5A4448", textAlign: "center" }}>
                  Te enviamos tu enlace y el acceso a tu cuenta por correo y WhatsApp.
                </p>
              </div>
            </>)}
          </div>
        </div>
      </div>
    </div>
  );
}
