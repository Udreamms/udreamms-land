"use client";

import "./FormularioV6.css";

export default function FormularioV6() {
  return (
    <div className="dc-FormularioV6">
      <div style={{ width: "100%", boxSizing: "border-box", background: "#FFFFFF", borderRadius: "24px", padding: "28px", boxShadow: "0 30px 70px rgba(18,16,14,0.22)", fontFamily: "Inter, system-ui, sans-serif", color: "#2A1418", display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          {" "}
          <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.4px", color: "#2A1418" }}>
            Asesoría gratis · 25 minutos
          </span>
          {" "}
          <span style={{ fontSize: "13px", color: "#6B5459" }}>
            Paso 1 de 3
          </span>
          {" "}
        </div>
        <div style={{ height: "6px", borderRadius: "999px", background: "#F6E6E3", overflow: "hidden" }}>
          <div style={{ height: "100%", width: "33%", borderRadius: "999px", background: "#4A111D" }}></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <h3 style={{ margin: "0", fontFamily: "Jost, Helvetica, sans-serif", fontWeight: "400", fontSize: "26px", lineHeight: "1.15", letterSpacing: "-0.4px" }}>
            Agenda tu asesoría gratis con un agente
          </h3>
          <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#6B5459" }}>
            25 minutos para guiarte en los siguientes pasos de tu visa de estudiante.
          </p>
        </div>
        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
          {"Nombre "}
          <input type="text" placeholder="Tu nombre" style={{ height: "50px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", color: "#2A1418" }} />
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
          {"WhatsApp "}
          <span style={{ display: "flex", gap: "8px" }}>
            <select aria-label="País" style={{ height: "50px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 10px", fontSize: "15px", fontFamily: "inherit", color: "#2A1418", background: "#FFFFFF" }}>
              <option>
                CO +57
              </option>
              <option>
                MX +52
              </option>
              <option>
                PE +51
              </option>
              <option>
                EC +593
              </option>
              <option>
                VE +58
              </option>
              <option>
                AR +54
              </option>
              <option>
                CL +56
              </option>
            </select>
            <input type="tel" placeholder="Número" style={{ flex: "1", minWidth: "0", height: "50px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", color: "#2A1418" }} />
          </span>
          {" "}
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>
          {"Correo "}
          <input type="email" placeholder="tu@correo.com" style={{ height: "50px", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "0 14px", fontSize: "16px", fontFamily: "inherit", color: "#2A1418" }} />
        </label>
        {" "}
        <a href={"/filtro"} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "999px", background: "#4A111D", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
          Quiero mi asesoría gratis
        </a>
        {" "}
        <p style={{ margin: "0", fontSize: "12px", lineHeight: "1.5", color: "#6B5459", textAlign: "center" }}>
          {"Tus datos están seguros. · "}
          <a href={"#privacidad"} style={{ color: "#2A1418" }}>
            Política de privacidad
          </a>
        </p>
      </div>
    </div>
  );
}
