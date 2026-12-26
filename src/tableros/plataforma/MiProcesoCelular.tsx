"use client";

import SiguienteNivelPronto from "@/ui2027/portal/SiguienteNivelPronto";
import { Inicial } from "@/ui2027/portal/Sesion";
import { rutaVisible } from "@/config/interruptores";
import "./MiProcesoCelular.css";

export default function MiProcesoCelular() {
  return (
    <div className="dc-MiProcesoCelular">
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#FBF6F4", color: "#2A1418", fontFamily: "Jost, Helvetica, sans-serif" }}>
        <header style={{ position: "sticky", top: "0", zIndex: "5", background: "#FBF6F4", display: "flex", alignItems: "center", gap: "10px", padding: "14px 20px", borderBottom: "1px solid #EBD9D6" }}>
          <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "30px", height: "30px", flex: "none" }}>
            <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#4A111D" strokeWidth="20" strokeLinecap="round" />
            <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
          </svg>
          <span style={{ fontSize: "15px", fontWeight: "500", letterSpacing: "0.24em", color: "#4A111D" }}>
            UDREAMMS
          </span>
          <span style={{ marginLeft: "auto", width: "34px", height: "34px", borderRadius: "50%", background: "#4A111D", border: "2px solid #F8CCD7", color: "#FBF6F4", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "13px", boxSizing: "border-box" }}>
            <Inicial />
          </span>
        </header>
        <main style={{ flex: "1", padding: "22px 20px 28px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <h1 style={{ margin: "0", fontSize: "34px", fontWeight: "500", lineHeight: "1.1" }}>
              {"Mi "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                proceso
              </em>
            </h1>
            <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
              Visa de estudiante F-1 · Plan Esencial
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "14px 16px" }}>
            <span style={{ display: "flex", justifyContent: "space-between", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600" }}>
              <span>
                Paso 4 de 9
              </span>
              <span style={{ color: "#99182A" }}>
                Preparación de documentos
              </span>
            </span>
            <span style={{ display: "flex", gap: "4px" }}>
              <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#4A111D" }}></span>
              <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#4A111D" }}></span>
              <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#4A111D" }}></span>
              <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#4A111D" }}></span>
              <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#F6E6E3" }}></span>
              <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#F6E6E3" }}></span>
              <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#F6E6E3" }}></span>
              <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#F6E6E3" }}></span>
              <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#F6E6E3" }}></span>
            </span>
          </div>
          <section style={{ background: "#4A111D", color: "#FBF6F4", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
              ACCIÓN REQUERIDA
            </span>
            <span style={{ fontSize: "19px", fontWeight: "500", lineHeight: "1.25" }}>
              Corrige tu estado de cuenta: falta el mes de octubre.
            </span>
            <a href={"#"} style={{ alignSelf: "flex-start", display: "inline-block", background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderRadius: "999px", padding: "13px 20px" }}>
              Subir de nuevo
            </a>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
              <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "500" }}>
                {"Tus "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                  documentos
                </em>
              </h2>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                4 de 9 listos
              </span>
            </div>
            <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", lineHeight: "1.5", color: "#5A4448" }}>
              Sube cada documento en PDF o foto nítida, directo desde tu celular.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "10px" }}>
                <span style={{ aspectRatio: "4 / 3", borderRadius: "10px", background: "#F6E6E3", display: "flex", flexDirection: "column", gap: "5px", padding: "12px", boxSizing: "border-box" }}>
                  <span style={{ height: "6px", width: "60%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "85%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "70%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                </span>
                <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.2", minHeight: "34px" }}>
                  Formulario I-20
                </span>
                <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "600", background: "#E7F1EA", color: "#2E6B45", borderRadius: "999px", padding: "3px 8px" }}>
                  ✓ Aprobado
                </span>
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                  Ver
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "10px" }}>
                <span style={{ aspectRatio: "4 / 3", borderRadius: "10px", background: "#F6E6E3", display: "flex", flexDirection: "column", gap: "5px", padding: "12px", boxSizing: "border-box" }}>
                  <span style={{ height: "6px", width: "60%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "85%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "70%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                </span>
                <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.2", minHeight: "34px" }}>
                  Carta de aceptación
                </span>
                <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "600", background: "#E7F1EA", color: "#2E6B45", borderRadius: "999px", padding: "3px 8px" }}>
                  ✓ Aprobado
                </span>
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                  Ver
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "10px" }}>
                <span style={{ aspectRatio: "4 / 3", borderRadius: "10px", background: "#F6E6E3", display: "flex", flexDirection: "column", gap: "5px", padding: "12px", boxSizing: "border-box" }}>
                  <span style={{ height: "6px", width: "60%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "85%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "70%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                </span>
                <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.2", minHeight: "34px" }}>
                  Pasaporte
                </span>
                <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "600", background: "#E7F1EA", color: "#2E6B45", borderRadius: "999px", padding: "3px 8px" }}>
                  ✓ Aprobado
                </span>
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                  Ver
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "10px" }}>
                <span style={{ aspectRatio: "4 / 3", borderRadius: "10px", border: "1.5px dashed #E9CFD3", display: "flex", alignItems: "center", justifyContent: "center", color: "#C79AA2", fontSize: "26px" }}>
                  +
                </span>
                <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.2", minHeight: "34px" }}>
                  Pago SEVIS (I-901)
                </span>
                <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "600", background: "#FBF6F4", color: "#5A4448", borderRadius: "999px", padding: "3px 8px" }}>
                  Falta subir
                </span>
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                  Adjuntar
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "10px" }}>
                <span style={{ aspectRatio: "4 / 3", borderRadius: "10px", background: "#F6E6E3", display: "flex", flexDirection: "column", gap: "5px", padding: "12px", boxSizing: "border-box" }}>
                  <span style={{ height: "6px", width: "60%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "85%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "70%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                </span>
                <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.2", minHeight: "34px" }}>
                  Confirmación DS-160
                </span>
                <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "600", background: "#FFF4DF", color: "#8A5A00", borderRadius: "999px", padding: "3px 8px" }}>
                  En revisión
                </span>
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                  Ver
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "10px" }}>
                <span style={{ aspectRatio: "4 / 3", borderRadius: "10px", border: "1.5px dashed #E9CFD3", display: "flex", alignItems: "center", justifyContent: "center", color: "#C79AA2", fontSize: "26px" }}>
                  +
                </span>
                <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.2", minHeight: "34px" }}>
                  Cita en la embajada
                </span>
                <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "600", background: "#FBF6F4", color: "#5A4448", borderRadius: "999px", padding: "3px 8px" }}>
                  Falta subir
                </span>
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                  Adjuntar
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #99182A", borderRadius: "16px", padding: "10px" }}>
                <span style={{ aspectRatio: "4 / 3", borderRadius: "10px", background: "#F6E6E3", display: "flex", flexDirection: "column", gap: "5px", padding: "12px", boxSizing: "border-box" }}>
                  <span style={{ height: "6px", width: "60%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "85%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "70%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                </span>
                <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.2", minHeight: "34px" }}>
                  Estado de cuenta bancario
                </span>
                <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "600", background: "#FCE3E6", color: "#99182A", borderRadius: "999px", padding: "3px 8px" }}>
                  Corregir
                </span>
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                  Adjuntar de nuevo
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "10px" }}>
                <span style={{ aspectRatio: "4 / 3", borderRadius: "10px", background: "#F6E6E3", display: "flex", flexDirection: "column", gap: "5px", padding: "12px", boxSizing: "border-box" }}>
                  <span style={{ height: "6px", width: "60%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "85%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                  <span style={{ height: "6px", width: "70%", background: "#E9CFD3", borderRadius: "3px" }}></span>
                </span>
                <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.2", minHeight: "34px" }}>
                  Foto 5 x 5 cm
                </span>
                <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "600", background: "#E7F1EA", color: "#2E6B45", borderRadius: "999px", padding: "3px 8px" }}>
                  ✓ Aprobado
                </span>
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                  Ver
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px", padding: "10px" }}>
                <span style={{ aspectRatio: "4 / 3", borderRadius: "10px", border: "1.5px dashed #E9CFD3", display: "flex", alignItems: "center", justifyContent: "center", color: "#C79AA2", fontSize: "26px" }}>
                  +
                </span>
                <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.2", minHeight: "34px" }}>
                  Affidavit of Support
                </span>
                <span style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "600", background: "#FBF6F4", color: "#5A4448", borderRadius: "999px", padding: "3px 8px" }}>
                  Falta subir
                </span>
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#4A111D", borderBottom: "2px solid #F8CCD7", alignSelf: "flex-start" }}>
                  Adjuntar
                </a>
              </div>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "500" }}>
                {"Tus "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                  datos
                </em>
                {" para el DS-160"}
              </h2>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                5 de 13 secciones · se guarda solo
              </span>
            </div>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#4A111D", color: "#FBF6F4" }}>
                  ✓
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Información personal
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#2E6B45", fontWeight: "600" }}>
                    Completa
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#4A111D", color: "#FBF6F4" }}>
                  ✓
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Tus estudios en EE. UU.
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#2E6B45", fontWeight: "600" }}>
                    Completa
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#4A111D", color: "#FBF6F4" }}>
                  ✓
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Estado civil
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#2E6B45", fontWeight: "600" }}>
                    Completa
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#4A111D", color: "#FBF6F4" }}>
                  ✓
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Pasaporte
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#2E6B45", fontWeight: "600" }}>
                    Completa
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#4A111D", color: "#FBF6F4" }}>
                  ✓
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Dirección y contacto
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#2E6B45", fontWeight: "600" }}>
                    Completa
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details open style={{ background: "#FFFFFF", border: "1px solid #F8CCD7", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#F8CCD7", color: "#4A111D" }}>
                  6
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Patrocinador
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#99182A", fontWeight: "600" }}>
                    Seguir aquí
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <div style={{ padding: "0 16px 18px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#5A4448" }}>
                  ¿Quién paga tus estudios?
                  <select style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", background: "#FBF6F4", border: "1px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px" }}>
                    <option>
                      Elige una opción
                    </option>
                    <option>
                      Yo mismo
                    </option>
                    <option>
                      Un familiar
                    </option>
                    <option>
                      Otra persona
                    </option>
                  </select>
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#5A4448" }}>
                  Nombre del patrocinador
                  <input type="text" placeholder="Nombre y apellidos" style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", background: "#FBF6F4", border: "1px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px" }} />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#5A4448" }}>
                  Relación contigo
                  <select style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", background: "#FBF6F4", border: "1px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px" }}>
                    <option>
                      Elige una opción
                    </option>
                    <option>
                      Padre o madre
                    </option>
                    <option>
                      Cónyuge
                    </option>
                    <option>
                      Hermano(a)
                    </option>
                    <option>
                      Otro familiar
                    </option>
                    <option>
                      Amigo(a)
                    </option>
                  </select>
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#5A4448" }}>
                  Teléfono del patrocinador
                  <input type="text" placeholder={"+"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", background: "#FBF6F4", border: "1px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px" }} />
                </label>
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#99182A" }}>
                  + Agregar otro patrocinador (hasta 3)
                </a>
                <a href={"#"} style={{ display: "block", textAlign: "center", background: "#4A111D", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderRadius: "999px", padding: "13px 20px" }}>
                  Guardar y seguir
                </a>
              </div>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#FBF6F4", color: "#5A4448", border: "1px solid #EBD9D6" }}>
                  7
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Hijos
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448", fontWeight: "600" }}>
                    Pendiente
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#FBF6F4", color: "#5A4448", border: "1px solid #EBD9D6" }}>
                  8
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Padres
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448", fontWeight: "600" }}>
                    Pendiente
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#FBF6F4", color: "#5A4448", border: "1px solid #EBD9D6" }}>
                  9
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Trabajo
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448", fontWeight: "600" }}>
                    Pendiente
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#FBF6F4", color: "#5A4448", border: "1px solid #EBD9D6" }}>
                  10
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Secundaria
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448", fontWeight: "600" }}>
                    Pendiente
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#FBF6F4", color: "#5A4448", border: "1px solid #EBD9D6" }}>
                  11
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Universidad
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448", fontWeight: "600" }}>
                    Pendiente
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#FBF6F4", color: "#5A4448", border: "1px solid #EBD9D6" }}>
                  12
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Viajes y redes sociales
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448", fontWeight: "600" }}>
                    Pendiente
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
            <details style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "16px" }}>
              <summary style={{ display: "flex", alignItems: "center", gap: "12px", padding: "15px 16px", cursor: "pointer" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "700", background: "#FBF6F4", color: "#5A4448", border: "1px solid #EBD9D6" }}>
                  13
                </span>
                <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    Contactos de emergencia
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#5A4448", fontWeight: "600" }}>
                    Pendiente
                  </span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
            </details>
          </section>
        </main>
        <a href={"#"} aria-label="Escribir al equipo" style={{ position: "sticky", bottom: "92px", alignSelf: "flex-end", margin: "-60px 18px 12px 0", zIndex: "6", width: "54px", height: "54px", borderRadius: "50%", background: "#F8CCD7", boxShadow: "0 10px 24px rgba(74,17,29,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px" }} fill="none" stroke="#4A111D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
          </svg>
        </a>
        <nav aria-label="Menú principal" style={{ position: "sticky", bottom: "0", zIndex: "5", display: "flex", background: "#4A111D", borderTop: "1px solid rgba(251,246,244,0.12)", paddingBottom: "14px" }}>
          <a href={"/portal"} aria-label="Inicio" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "500", textAlign: "center", lineHeight: "1.1" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
            </svg>
            Inicio
          </a>
          <a href={"/portal/mi-proceso"} aria-label="Mi proceso" aria-current="page" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "#F8CCD7", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "700", textAlign: "center", lineHeight: "1.1" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 4h6l1 2h3v15H5V6h3z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            Mi proceso
          </a>
          <a href={"/portal/programas/proceso-de-visa"} aria-label="Programas" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "500", textAlign: "center", lineHeight: "1.1" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M10 9l5 3-5 3z" />
            </svg>
            Programas
          </a>
          {rutaVisible("/portal/siguiente-nivel") ? (
            <a href={"/portal/siguiente-nivel"} aria-label="Siguiente nivel" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "500", textAlign: "center", lineHeight: "1.1" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
              </svg>
              Siguiente nivel
            </a>
          ) : <SiguienteNivelPronto style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "500", textAlign: "center", lineHeight: "1.1" }} />}
        </nav>
      </div>
    </div>
  );
}
