"use client";

import { ENLACES } from "@/config/enlaces";
import { medio } from "@/config/medios";
import "./LibroVideoEstadoDeCuenta.css";

export default function LibroVideoEstadoDeCuenta() {
  return (
    <div className="dc-LibroVideoEstadoDeCuenta">
      <div style={{ minHeight: "100vh", maxWidth: "480px", margin: "0 auto", background: "#FBF6F4", fontFamily: "Jost, Helvetica, sans-serif", color: "#2A1418", display: "flex", flexDirection: "column" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "30px", height: "30px", flex: "none" }}>
              <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#4A111D" strokeWidth="20" strokeLinecap="round" />
              <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
            </svg>
            <span style={{ fontWeight: "500", fontSize: "14px", letterSpacing: "0.26em", color: "#4A111D" }}>
              UDREAMMS
            </span>
          </span>
        </header>
        <section style={{ display: "flex", flexDirection: "column", gap: "18px", padding: "8px 20px 28px" }}>
          {" "}
          <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", color: "#4A111D", background: "#F8CCD7", borderRadius: "999px", padding: "6px 12px" }}>
            MI LIBRO DIGITAL · VIDEO DE ULI
          </span>
          {" "}
          <h1 style={{ margin: "0", fontSize: "34px", fontWeight: "500", lineHeight: "1.08" }}>
            Tu estado de cuenta
          </h1>
          <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "18px", overflow: "hidden", background: "#4A111D", boxShadow: "0 12px 30px rgba(42,20,24,0.18)" }}>
            <video src={medio("a565b4465dce7f5cbaf62022d12ddff6")} poster={medio("a9ae678769eaaf47f0be8c918653d808")} controls playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#4A111D" }} />
          </div>
          <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
            {"Este video es parte de Mi libro digital, "}
            <em style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px" }}>
              Cómo obtener tu visa de estudiante
            </em>
            . Crea tu cuenta y encuentra todo tu proceso, tus recursos y tu comunidad en un solo lugar.
          </p>
          {" "}
          <a href={ENLACES.crearCuenta} style={{ display: "block", textAlign: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "18px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "18px 24px" }}>
            Crear mi cuenta
          </a>
          {" "}
          <span style={{ textAlign: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
            {"¿Ya tienes cuenta? "}
            <a href={"/portal/libro"} style={{ color: "#99182A", fontWeight: "600" }}>
              Inicia sesión
            </a>
          </span>
          {" "}
        </section>
        <footer style={{ marginTop: "auto", padding: "18px 20px 26px", borderTop: "1px solid #EBD9D6", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", lineHeight: "1.5", color: "#8A7276" }}>
          Udreamms es una agencia privada de asesoría educativa. No es una entidad del gobierno de EE. UU. ni de ningún consulado.
        </footer>
      </div>
    </div>
  );
}
