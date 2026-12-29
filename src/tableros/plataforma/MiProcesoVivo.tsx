"use client";

import VisaNegada from "@/ui2027/portal/VisaNegada";
import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { rutaVisible } from "@/config/interruptores";
import { useEffect, useState } from "react";
import { ENLACES } from "@/config/enlaces";
import { DOCUMENTOS, PASOS, infoDoc, pasoActual, useExpediente } from "@/ui2027/portal/expediente";
import { SECCIONES, seccionCompleta, seccionesDe } from "@/ui2027/portal/ds160";
import { EncabezadoSeccion, FichaPersona, SeccionNoAplica, TarjetaDocumento, type EstadoSeccion } from "@/ui2027/portal/MiProcesoPartes";
import { nombreDe, useSesion } from "@/ui2027/portal/Sesion";
import { planDe, useResumenPersonas } from "@/ui2027/portal/plan";
import "./MiProceso.css";

export default function MiProcesoVivo() {
  const { persona, setPersona, personas, agregarPersona, expediente, datos: d, cambiar, guardarYa, subir, guardando } = useExpediente();
  const { perfil, usuario } = useSesion();
  const titular = persona === "1";
  const secciones = seccionesDe(titular);
  const completas = secciones.filter((x) => seccionCompleta(x, d)).length;
  const primeraPendiente = secciones.find((x) => !seccionCompleta(x, d))?.n ?? 0;
  const [abierta, setAbierta] = useState<number | null>(null);
  const abiertaReal = abierta ?? primeraPendiente;
  const paso = pasoActual(expediente);
  const listos = DOCUMENTOS.filter((x) => { const e = infoDoc(expediente, x.clave).estado; return e === "aprobado" || e === "revision"; }).length;
  const aCorregir = DOCUMENTOS.map((doc) => ({ doc, ...infoDoc(expediente, doc.clave) })).find((x) => x.estado === "corregir");
  const plan = planDe(perfil);
  const nombreTitular = nombreDe(perfil, usuario) || "Tú";
  const nombrePersona = (d.nombres || "").trim().split(/\s+/)[0] || (titular ? nombreTitular : "Familiar");
  const resumen = useResumenPersonas(personas);

  useEffect(() => { setAbierta(null); }, [persona]);

  const estadoSeccion = (n: number): EstadoSeccion => {
    const x = SECCIONES[n - 1];
    if (seccionCompleta(x, d)) return "completa";
    return n === primeraPendiente ? "actual" : "pendiente";
  };
  const alternar = (e: React.MouseEvent, n: number) => {
    e.preventDefault();
    setAbierta(abiertaReal === n ? 0 : n);
  };
  const seguir = async (e: React.MouseEvent, n: number) => {
    e.preventDefault();
    await guardarYa();
    const siguiente = secciones.find((x) => x.n > n && !seccionCompleta(x, d))?.n ?? secciones.find((x) => x.n > n)?.n ?? 0;
    setAbierta(siguiente);
    if (siguiente) requestAnimationFrame(() => document.querySelector(`[data-seccion="${siguiente}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <div className="dc-MiProceso">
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
            <a href={"/portal/mi-proceso"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", background: "#4A111D", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <main style={{ flex: "999 1 640px", minWidth: "0", padding: "40px 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px", maxWidth: "1100px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <h1 style={{ margin: "0", fontSize: "40px", fontWeight: "500", lineHeight: "1.1" }}>
              {"Mi "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                proceso
              </em>
            </h1>
            {" "}
            <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", color: "#5A4448" }}>
              {titular ? `${personas.length > 1 ? "Expediente familiar · " : ""}Visa de estudiante F-1${plan ? ` · Plan ${plan}` : ""}` : `Expediente familiar · ${nombrePersona} · Acompañante F-2`}
            </span>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 18px" }}>
              <div style={{ display: "flex", gap: "5px" }}>

                {PASOS.map((p, i) => (

                  <span key={p.id} style={{ width: "26px", height: "6px", borderRadius: "6px", background: i + 1 < paso ? "#4A111D" : i + 1 === paso ? "#F8CCD7" : "#EBD9D6" }}></span>

                ))}
              </div>
              {" "}
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#5A4448" }}>
                {`Paso ${paso} de 9 · `}
                <strong style={{ color: "#2A1418", fontWeight: "600" }}>
                  {expediente?.status === "negados" ? "Visa negada" : PASOS[paso - 1].nombre}
                </strong>
              </span>
              {" "}
            </div>
          </div>
          {expediente?.status === "negados" && <VisaNegada />}
          {" "}
          {personas.length > 1 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#5A4448" }}>
                ¿DE QUIÉN SON LOS DATOS?
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
                {personas.map((p, i) => (
                  <FichaPersona key={p} i={i} nombre={p === persona ? nombrePersona : resumen[p]?.nombre || (i === 0 ? nombreTitular : "Familiar")} rol={i === 0 ? "Titular" : resumen[p]?.rol || "Familiar"} avance={p === persona ? `${completas} de ${secciones.length}` : resumen[p]?.avance || ""} activa={p === persona} alElegir={() => setPersona(p)} />
                ))}
                <a href="#" onClick={(e) => { e.preventDefault(); agregarPersona(); }} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", padding: "10px 16px", borderRadius: "999px", border: "1.5px dashed #C79AA2" }}>
                  + Agregar familiar
                </a>
              </div>
            </div>
          ) : (
          <a href="#" onClick={(e) => { e.preventDefault(); agregarPersona(); }} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#5A4448", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
            ¿Viajas con tu pareja o tus hijos? Agrégalos aquí
          </a>
          )}
          {" "}
          {aCorregir && (
          <div style={{ background: "#4A111D", color: "#FBF6F4", borderRadius: "20px", padding: "20px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px" }}>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7", flex: "none" }}>
              ACCIÓN REQUERIDA
            </span>
            {" "}
            <span style={{ flex: "1 1 280px", fontSize: "18px", fontWeight: "500" }}>
              {`Corrige tu ${aCorregir.doc.enFrase}${aCorregir.nota ? `: ${aCorregir.nota.replace(/\.$/, "").toLowerCase()}` : ""}.`}
            </span>
            {" "}
            <a href={"#documentos"} style={{ background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "15px", padding: "12px 22px", borderRadius: "999px", flex: "none" }}>
              Subir de nuevo
            </a>
            {" "}
          </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
              <h2 style={{ margin: "0", fontSize: "24px", fontWeight: "500" }}>
                {"Tus "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                  documentos
                </em>
              </h2>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                {`${listos} de 9 listos`}
              </span>
            </div>
            <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448", lineHeight: "1.5" }}>
              Sube cada documento en PDF o foto nítida. El pasaporte debe estar vigente por al menos 6 meses más y el estado de cuenta debe ser de los últimos 3 meses.
            </p>
            <div id="documentos" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(168px, 1fr))", gap: "14px", scrollMarginTop: "24px" }}>
              {DOCUMENTOS.map((doc) => (
                <TarjetaDocumento key={persona + doc.clave} doc={doc} info={infoDoc(expediente, doc.clave)} subir={(f) => subir(doc.clave, f)} />
              ))}
            </div>
          </div>
          <div style={{ border: "1px solid #EBD9D6", borderRadius: "24px", overflow: "hidden", background: "#FDFAF9" }}>
            <div style={{ padding: "22px 24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", background: "#FFFFFF" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <h2 style={{ margin: "0", fontSize: "24px", fontWeight: "500" }}>
                  {"Tus "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                    datos
                  </em>
                  {" para el DS-160"}
                </h2>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                  {`${completas} de ${secciones.length} secciones · ${guardando === "error" ? "no se pudo guardar, reintentamos" : "se guarda solo"}`}
                </span>
              </div>
              <div style={{ flex: "0 1 220px", minWidth: "160px" }}>
                <span style={{ height: "6px", borderRadius: "6px", background: "#F6E6E3", display: "block" }}>
                  <span style={{ display: "block", width: "38%", height: "6px", borderRadius: "6px", background: "#4A111D" }}></span>
                </span>
              </div>
            </div>
            <details data-seccion="1" open={abiertaReal === 1} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="1. Información personal" estado={estadoSeccion(1)} alAbrir={(e) => alternar(e, 1)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Apellidos
                    </span>
                    <input name="apellidos" value={d.apellidos || ""} onChange={(e) => cambiar("apellidos", e.target.value)} type="text" placeholder="Como en el pasaporte" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombres
                    </span>
                    <input name="nombres" value={d.nombres || ""} onChange={(e) => cambiar("nombres", e.target.value)} type="text" placeholder="Como en el pasaporte" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre completo en tu alfabeto nativo
                    </span>
                    <input name="nombre_alfabeto_nativo" value={d.nombre_alfabeto_nativo || ""} onChange={(e) => cambiar("nombre_alfabeto_nativo", e.target.value)} type="text" placeholder="Solo si tu idioma usa otro alfabeto" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Has usado otros nombres? (de soltera, apodos legales)
                    </span>
                    <select name="otros_nombres" value={d.otros_nombres || ""} onChange={(e) => cambiar("otros_nombres", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Sexo
                    </span>
                    <select name="sexo" value={d.sexo || ""} onChange={(e) => cambiar("sexo", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Femenino
                      </option>
                      <option>
                        Masculino
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de nacimiento
                    </span>
                    <input name="fecha_nacimiento" value={d.fecha_nacimiento || ""} onChange={(e) => cambiar("fecha_nacimiento", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ciudad de nacimiento
                    </span>
                    <input name="ciudad_nacimiento" value={d.ciudad_nacimiento || ""} onChange={(e) => cambiar("ciudad_nacimiento", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Estado o provincia de nacimiento
                    </span>
                    <input name="estado_nacimiento" value={d.estado_nacimiento || ""} onChange={(e) => cambiar("estado_nacimiento", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      País de nacimiento
                    </span>
                    <input name="pais_nacimiento" value={d.pais_nacimiento || ""} onChange={(e) => cambiar("pais_nacimiento", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nacionalidad
                    </span>
                    <input name="nacionalidad" value={d.nacionalidad || ""} onChange={(e) => cambiar("nacionalidad", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tienes otra nacionalidad?
                    </span>
                    <select name="otra_nacionalidad" value={d.otra_nacionalidad || ""} onChange={(e) => cambiar("otra_nacionalidad", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Eres residente permanente de otro país?
                    </span>
                    <select name="residente_otro_pais" value={d.residente_otro_pais || ""} onChange={(e) => cambiar("residente_otro_pais", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Número de identificación nacional
                    </span>
                    <input name="id_nacional" value={d.id_nacional || ""} onChange={(e) => cambiar("id_nacional", e.target.value)} type="text" placeholder="Cédula, DNI, CURP…" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Número de seguro social de EE. UU.
                    </span>
                    <input name="ssn_usa" value={d.ssn_usa || ""} onChange={(e) => cambiar("ssn_usa", e.target.value)} type="text" placeholder="Si no tienes, déjalo vacío" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Número de contribuyente de EE. UU. (ITIN)
                    </span>
                    <input name="itin_usa" value={d.itin_usa || ""} onChange={(e) => cambiar("itin_usa", e.target.value)} type="text" placeholder="Si no tienes, déjalo vacío" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 1)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            {titular ? (
            <details data-seccion="2" open={abiertaReal === 2} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="2. Tus estudios en EE. UU." estado={estadoSeccion(2)} alAbrir={(e) => alternar(e, 2)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Por qué quieres estudiar inglés?
                    </span>
                    <textarea name="motivo_estudio_ingles" value={d.motivo_estudio_ingles || ""} onChange={(e) => cambiar("motivo_estudio_ingles", e.target.value)} rows={3} placeholder="Cuéntalo con tus palabras: tu razón ligada a tus estudios, trabajo o negocio" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", resize: "vertical" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Escuela
                    </span>
                    <input name="nombre_escuela" value={d.nombre_escuela || ""} onChange={(e) => cambiar("nombre_escuela", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Programa
                    </span>
                    <input name="programa_escuela" value={d.programa_escuela || ""} onChange={(e) => cambiar("programa_escuela", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ciudad y estado de la escuela
                    </span>
                    <input name="ciudad_escuela" value={d.ciudad_escuela || ""} onChange={(e) => cambiar("ciudad_escuela", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Número SEVIS (aparece en tu I-20)
                    </span>
                    <input name="numero_sevis" value={d.numero_sevis || ""} onChange={(e) => cambiar("numero_sevis", e.target.value)} type="text" placeholder="N00…" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de inicio del programa
                    </span>
                    <input name="semestre_inicio" value={d.semestre_inicio || ""} onChange={(e) => cambiar("semestre_inicio", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de término del programa
                    </span>
                    <input name="fecha_fin_programa" value={d.fecha_fin_programa || ""} onChange={(e) => cambiar("fecha_fin_programa", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Horario de clases
                    </span>
                    <select name="horario_estudio" value={d.horario_estudio || ""} onChange={(e) => cambiar("horario_estudio", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Mañana
                      </option>
                      <option>
                        Tarde
                      </option>
                      <option>
                        Noche
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Te han negado una visa de EE. UU. antes?
                    </span>
                    <select name="rechazo_estudiante_previo" value={d.rechazo_estudiante_previo || ""} onChange={(e) => cambiar("rechazo_estudiante_previo", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 2)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            ) : (
              <SeccionNoAplica titulo="2. Tus estudios en EE. UU." />
            )}
            <details data-seccion="3" open={abiertaReal === 3} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="3. Estado civil" estado={estadoSeccion(3)} alAbrir={(e) => alternar(e, 3)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Estado civil
                    </span>
                    <select name="estado_civil" value={d.estado_civil || ""} onChange={(e) => cambiar("estado_civil", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Soltero(a)
                      </option>
                      <option>
                        Casado(a)
                      </option>
                      <option>
                        Unión libre
                      </option>
                      <option>
                        Divorciado(a)
                      </option>
                      <option>
                        Viudo(a)
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre completo del cónyuge
                    </span>
                    <input name="nombre_conyuge" value={d.nombre_conyuge || ""} onChange={(e) => cambiar("nombre_conyuge", e.target.value)} type="text" placeholder="Si aplica" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de nacimiento del cónyuge
                    </span>
                    <input name="fecha_nacimiento_conyuge" value={d.fecha_nacimiento_conyuge || ""} onChange={(e) => cambiar("fecha_nacimiento_conyuge", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nacionalidad del cónyuge
                    </span>
                    <input name="nacionalidad_conyuge" value={d.nacionalidad_conyuge || ""} onChange={(e) => cambiar("nacionalidad_conyuge", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ciudad y país de nacimiento del cónyuge
                    </span>
                    <input name="ciudad_conyuge" value={d.ciudad_conyuge || ""} onChange={(e) => cambiar("ciudad_conyuge", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección del cónyuge
                    </span>
                    <select name="direccion_conyuge" value={d.direccion_conyuge || ""} onChange={(e) => cambiar("direccion_conyuge", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        La misma que la mía
                      </option>
                      <option>
                        Otra
                      </option>
                    </select>
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 3)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details data-seccion="4" open={abiertaReal === 4} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="4. Pasaporte" estado={estadoSeccion(4)} alAbrir={(e) => alternar(e, 4)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Tipo de pasaporte
                    </span>
                    <select name="tipo_pasaporte" value={d.tipo_pasaporte || ""} onChange={(e) => cambiar("tipo_pasaporte", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Ordinario
                      </option>
                      <option>
                        Oficial
                      </option>
                      <option>
                        Diplomático
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Número de pasaporte
                    </span>
                    <input name="num_pasaporte" value={d.num_pasaporte || ""} onChange={(e) => cambiar("num_pasaporte", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      País que emitió el pasaporte
                    </span>
                    <input name="pais_pasaporte" value={d.pais_pasaporte || ""} onChange={(e) => cambiar("pais_pasaporte", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ciudad de emisión
                    </span>
                    <input name="ciudad_pasaporte" value={d.ciudad_pasaporte || ""} onChange={(e) => cambiar("ciudad_pasaporte", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de emisión
                    </span>
                    <input name="fecha_emision_pasaporte" value={d.fecha_emision_pasaporte || ""} onChange={(e) => cambiar("fecha_emision_pasaporte", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de vencimiento
                    </span>
                    <input name="fecha_expiracion_pasaporte" value={d.fecha_expiracion_pasaporte || ""} onChange={(e) => cambiar("fecha_expiracion_pasaporte", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Has perdido o te han robado un pasaporte?
                    </span>
                    <select name="perdio_pasaporte" value={d.perdio_pasaporte || ""} onChange={(e) => cambiar("perdio_pasaporte", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 4)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details data-seccion="5" open={abiertaReal === 5} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="5. Dirección y contacto" estado={estadoSeccion(5)} alAbrir={(e) => alternar(e, 5)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección
                    </span>
                    <input name="direccion_domicilio" value={d.direccion_domicilio || ""} onChange={(e) => cambiar("direccion_domicilio", e.target.value)} type="text" placeholder="Calle y número" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ciudad
                    </span>
                    <input name="ciudad_domicilio" value={d.ciudad_domicilio || ""} onChange={(e) => cambiar("ciudad_domicilio", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Estado o provincia
                    </span>
                    <input name="estado_domicilio" value={d.estado_domicilio || ""} onChange={(e) => cambiar("estado_domicilio", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Código postal
                    </span>
                    <input name="codigo_postal" value={d.codigo_postal || ""} onChange={(e) => cambiar("codigo_postal", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      País
                    </span>
                    <input name="pais_domicilio" value={d.pais_domicilio || ""} onChange={(e) => cambiar("pais_domicilio", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tu dirección postal es diferente?
                    </span>
                    <select name="direccion_postal_diferente" value={d.direccion_postal_diferente || ""} onChange={(e) => cambiar("direccion_postal_diferente", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Teléfono principal
                    </span>
                    <input name="celular_contacto" value={d.celular_contacto || ""} onChange={(e) => cambiar("celular_contacto", e.target.value)} type="text" placeholder={"+57"} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Teléfono secundario
                    </span>
                    <input name="telefono_secundario" value={d.telefono_secundario || ""} onChange={(e) => cambiar("telefono_secundario", e.target.value)} type="text" placeholder="Opcional" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Teléfono del trabajo
                    </span>
                    <input name="telefono_trabajo_contacto" value={d.telefono_trabajo_contacto || ""} onChange={(e) => cambiar("telefono_trabajo_contacto", e.target.value)} type="text" placeholder="Opcional" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Usaste otros números en los últimos 5 años?
                    </span>
                    <select name="otros_telefonos" value={d.otros_telefonos || ""} onChange={(e) => cambiar("otros_telefonos", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Correo electrónico
                    </span>
                    <input name="email_contacto" value={d.email_contacto || ""} onChange={(e) => cambiar("email_contacto", e.target.value)} type="text" placeholder="correo@ejemplo.com" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Usaste otros correos en los últimos 5 años?
                    </span>
                    <select name="otros_correos" value={d.otros_correos || ""} onChange={(e) => cambiar("otros_correos", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 5)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details data-seccion="6" open={abiertaReal === 6} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="6. Patrocinador" estado={estadoSeccion(6)} alAbrir={(e) => alternar(e, 6)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Quién paga tus estudios?
                    </span>
                    <select name="quien_paga" value={d.quien_paga || ""} onChange={(e) => cambiar("quien_paga", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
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
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre completo del patrocinador
                    </span>
                    <input name="sponsor_nombres" value={d.sponsor_nombres || ""} onChange={(e) => cambiar("sponsor_nombres", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Parentesco
                    </span>
                    <input name="sponsor_parentesco" value={d.sponsor_parentesco || ""} onChange={(e) => cambiar("sponsor_parentesco", e.target.value)} type="text" placeholder="Padre, madre, tío…" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Teléfono
                    </span>
                    <input name="sponsor_celular" value={d.sponsor_celular || ""} onChange={(e) => cambiar("sponsor_celular", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Correo electrónico
                    </span>
                    <input name="sponsor_email" value={d.sponsor_email || ""} onChange={(e) => cambiar("sponsor_email", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección completa
                    </span>
                    <input name="sponsor_direccion" value={d.sponsor_direccion || ""} onChange={(e) => cambiar("sponsor_direccion", e.target.value)} type="text" placeholder="Calle, ciudad y país" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                </div>
                <a href={"#"} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                  + Agregar otro patrocinador (hasta 3)
                </a>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 6)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details data-seccion="7" open={abiertaReal === 7} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="7. Hijos" estado={estadoSeccion(7)} alAbrir={(e) => alternar(e, 7)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tienes hijos?
                    </span>
                    <select name="tiene_hijos" value={d.tiene_hijos || ""} onChange={(e) => cambiar("tiene_hijos", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre completo del hijo o hija
                    </span>
                    <input name="hijo1_nombres" value={d.hijo1_nombres || ""} onChange={(e) => cambiar("hijo1_nombres", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de nacimiento
                    </span>
                    <input name="hijo1_fecha_nac" value={d.hijo1_fecha_nac || ""} onChange={(e) => cambiar("hijo1_fecha_nac", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Viaja contigo?
                    </span>
                    <select name="hijo1_viaja" value={d.hijo1_viaja || ""} onChange={(e) => cambiar("hijo1_viaja", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <a href={"#"} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                  + Agregar otro hijo
                </a>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 7)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details data-seccion="8" open={abiertaReal === 8} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="8. Padres" estado={estadoSeccion(8)} alAbrir={(e) => alternar(e, 8)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Apellidos del padre
                    </span>
                    <input name="apellidos_papa" value={d.apellidos_papa || ""} onChange={(e) => cambiar("apellidos_papa", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombres del padre
                    </span>
                    <input name="nombres_papa" value={d.nombres_papa || ""} onChange={(e) => cambiar("nombres_papa", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de nacimiento del padre
                    </span>
                    <input name="fecha_nac_papa" value={d.fecha_nac_papa || ""} onChange={(e) => cambiar("fecha_nac_papa", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tu padre está en EE. UU.?
                    </span>
                    <select name="papa_en_usa" value={d.papa_en_usa || ""} onChange={(e) => cambiar("papa_en_usa", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Apellidos de la madre
                    </span>
                    <input name="apellidos_mama" value={d.apellidos_mama || ""} onChange={(e) => cambiar("apellidos_mama", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombres de la madre
                    </span>
                    <input name="nombres_mama" value={d.nombres_mama || ""} onChange={(e) => cambiar("nombres_mama", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de nacimiento de la madre
                    </span>
                    <input name="fecha_nac_mama" value={d.fecha_nac_mama || ""} onChange={(e) => cambiar("fecha_nac_mama", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tu madre está en EE. UU.?
                    </span>
                    <select name="mama_en_usa" value={d.mama_en_usa || ""} onChange={(e) => cambiar("mama_en_usa", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 8)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details data-seccion="9" open={abiertaReal === 9} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="9. Trabajo" estado={estadoSeccion(9)} alAbrir={(e) => alternar(e, 9)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ocupación actual
                    </span>
                    <select name="ocupacion" value={d.ocupacion || ""} onChange={(e) => cambiar("ocupacion", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Empleado
                      </option>
                      <option>
                        Independiente
                      </option>
                      <option>
                        Estudiante
                      </option>
                      <option>
                        Dueño de negocio
                      </option>
                      <option>
                        Sin empleo
                      </option>
                      <option>
                        Otra
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre del empleador o negocio
                    </span>
                    <input name="trabajo_empresa" value={d.trabajo_empresa || ""} onChange={(e) => cambiar("trabajo_empresa", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección del trabajo
                    </span>
                    <input name="trabajo_direccion" value={d.trabajo_direccion || ""} onChange={(e) => cambiar("trabajo_direccion", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Teléfono del trabajo
                    </span>
                    <input name="trabajo_telefono" value={d.trabajo_telefono || ""} onChange={(e) => cambiar("trabajo_telefono", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de inicio
                    </span>
                    <input name="trabajo_fecha_inicio" value={d.trabajo_fecha_inicio || ""} onChange={(e) => cambiar("trabajo_fecha_inicio", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Ingreso mensual (en moneda local)
                    </span>
                    <input name="trabajo_salario" value={d.trabajo_salario || ""} onChange={(e) => cambiar("trabajo_salario", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Describe brevemente tus funciones
                    </span>
                    <textarea name="trabajo_descripcion" value={d.trabajo_descripcion || ""} onChange={(e) => cambiar("trabajo_descripcion", e.target.value)} rows={3} placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", resize: "vertical" }} />
                  </label>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tuviste trabajos anteriores en los últimos 5 años?
                    </span>
                    <select name="trabajo_anterior_si" value={d.trabajo_anterior_si || ""} onChange={(e) => cambiar("trabajo_anterior_si", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <a href={"#"} style={{ alignSelf: "flex-start", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                  + Agregar trabajo anterior
                </a>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 9)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details data-seccion="10" open={abiertaReal === 10} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="10. Secundaria" estado={estadoSeccion(10)} alAbrir={(e) => alternar(e, 10)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre del colegio
                    </span>
                    <input name="secundaria_nombre" value={d.secundaria_nombre || ""} onChange={(e) => cambiar("secundaria_nombre", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección del colegio
                    </span>
                    <input name="secundaria_direccion" value={d.secundaria_direccion || ""} onChange={(e) => cambiar("secundaria_direccion", e.target.value)} type="text" placeholder="Ciudad y país" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Año de inicio
                    </span>
                    <input name="secundaria_fecha_inicio" value={d.secundaria_fecha_inicio || ""} onChange={(e) => cambiar("secundaria_fecha_inicio", e.target.value)} type="text" placeholder="AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Año de término
                    </span>
                    <input name="secundaria_fecha_fin" value={d.secundaria_fecha_fin || ""} onChange={(e) => cambiar("secundaria_fecha_fin", e.target.value)} type="text" placeholder="AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 10)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details data-seccion="11" open={abiertaReal === 11} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="11. Universidad" estado={estadoSeccion(11)} alAbrir={(e) => alternar(e, 11)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Estudiaste en la universidad o en un instituto?
                    </span>
                    <select name="estudio_universidad" value={d.estudio_universidad || ""} onChange={(e) => cambiar("estudio_universidad", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Nombre de la institución
                    </span>
                    <input name="universidad_nombre" value={d.universidad_nombre || ""} onChange={(e) => cambiar("universidad_nombre", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Carrera o programa
                    </span>
                    <input name="universidad_programa" value={d.universidad_programa || ""} onChange={(e) => cambiar("universidad_programa", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dirección
                    </span>
                    <input name="universidad_direccion" value={d.universidad_direccion || ""} onChange={(e) => cambiar("universidad_direccion", e.target.value)} type="text" placeholder="Ciudad y país" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Año de inicio
                    </span>
                    <input name="universidad_fecha_inicio" value={d.universidad_fecha_inicio || ""} onChange={(e) => cambiar("universidad_fecha_inicio", e.target.value)} type="text" placeholder="AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Año de término
                    </span>
                    <input name="universidad_fecha_fin" value={d.universidad_fecha_fin || ""} onChange={(e) => cambiar("universidad_fecha_fin", e.target.value)} type="text" placeholder="AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 11)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details data-seccion="12" open={abiertaReal === 12} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="12. Viajes y redes sociales" estado={estadoSeccion(12)} alAbrir={(e) => alternar(e, 12)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Dónde te vas a quedar en EE. UU.
                    </span>
                    <input name="usa_hospedaje_direccion" value={d.usa_hospedaje_direccion || ""} onChange={(e) => cambiar("usa_hospedaje_direccion", e.target.value)} type="text" placeholder="Dirección, residencia de estudiantes o Airbnb" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Fecha de llegada prevista
                    </span>
                    <input name="fecha_llegada" value={d.fecha_llegada || ""} onChange={(e) => cambiar("fecha_llegada", e.target.value)} type="text" placeholder="DD / MM / AAAA" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Has estado antes en EE. UU.?
                    </span>
                    <select name="estuvo_en_usa" value={d.estuvo_en_usa || ""} onChange={(e) => cambiar("estuvo_en_usa", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Has tenido una visa de EE. UU.?
                    </span>
                    <select name="tiene_visa_turista" value={d.tiene_visa_turista || ""} onChange={(e) => cambiar("tiene_visa_turista", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Tienes familiares directos en EE. UU.?
                    </span>
                    <select name="familia_en_usa" value={d.familia_en_usa || ""} onChange={(e) => cambiar("familia_en_usa", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Países que visitaste en los últimos 5 años
                    </span>
                    <input name="paises_visitados" value={d.paises_visitados || ""} onChange={(e) => cambiar("paises_visitados", e.target.value)} type="text" placeholder="Separados por coma" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Idiomas que hablas
                    </span>
                    <input name="idiomas_habla" value={d.idiomas_habla || ""} onChange={(e) => cambiar("idiomas_habla", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Redes sociales que usaste en los últimos 5 años
                    </span>
                    <textarea name="redes_sociales" value={d.redes_sociales || ""} onChange={(e) => cambiar("redes_sociales", e.target.value)} rows={3} placeholder="Plataforma y usuario (Instagram, Facebook, TikTok…)" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", resize: "vertical" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Hiciste servicio militar?
                    </span>
                    <select name="servicio_militar" value={d.servicio_militar || ""} onChange={(e) => cambiar("servicio_militar", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      ¿Perteneces a alguna organización o grupo?
                    </span>
                    <select name="organizaciones" value={d.organizaciones || ""} onChange={(e) => cambiar("organizaciones", e.target.value)} style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }}>
                      <option value="">
                        Elige una opción
                      </option>
                      <option>
                        Sí
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </label>
                </div>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                  {"Si respondes \"Sí\", te pediremos fechas y detalles."}
                </span>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 12)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
            <details data-seccion="13" open={abiertaReal === 13} style={{ borderTop: "1px solid #EBD9D6", background: "#FFFFFF" }}>
              <EncabezadoSeccion titulo="13. Contactos de emergencia" estado={estadoSeccion(13)} alAbrir={(e) => alternar(e, 13)} />
              <div style={{ padding: "4px 24px 28px 64px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 1: nombre completo
                    </span>
                    <input name="c1_nombre" value={d.c1_nombre || ""} onChange={(e) => cambiar("c1_nombre", e.target.value)} type="text" placeholder="No puede ser familiar" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 1: teléfono
                    </span>
                    <input name="c1_telefono" value={d.c1_telefono || ""} onChange={(e) => cambiar("c1_telefono", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 1: correo
                    </span>
                    <input name="c1_email" value={d.c1_email || ""} onChange={(e) => cambiar("c1_email", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 1: dirección
                    </span>
                    <input name="c1_direccion" value={d.c1_direccion || ""} onChange={(e) => cambiar("c1_direccion", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 2: nombre completo
                    </span>
                    <input name="c2_nombre" value={d.c2_nombre || ""} onChange={(e) => cambiar("c2_nombre", e.target.value)} type="text" placeholder="No puede ser familiar" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 2: teléfono
                    </span>
                    <input name="c2_telefono" value={d.c2_telefono || ""} onChange={(e) => cambiar("c2_telefono", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 2: correo
                    </span>
                    <input name="c2_email" value={d.c2_email || ""} onChange={(e) => cambiar("c2_email", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                  <label style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "500" }}>
                      Contacto 2: dirección
                    </span>
                    <input name="c2_direccion" value={d.c2_direccion || ""} onChange={(e) => cambiar("c2_direccion", e.target.value)} type="text" placeholder="" style={{ boxSizing: "border-box", width: "100%", border: "1.5px solid #EBD9D6", borderRadius: "12px", padding: "12px 14px", background: "#FFFFFF", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418" }} />
                  </label>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <a href={"#"} onClick={(e) => seguir(e, 13)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "13px 24px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4" }}>
                    Guardar y seguir
                  </a>
                </div>
              </div>
            </details>
          </div>
          <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#99182A", flex: "none" }}></span>
            Todo lo que escribes y subes se guarda solo y llega al instante al equipo Udreamms.
          </p>
          {" "}
          <a href={ENLACES.whatsapp} target="_blank" rel="noopener noreferrer" style={{ position: "fixed", right: "28px", bottom: "28px", display: "flex", alignItems: "center", gap: "10px", background: "#4A111D", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "15px", padding: "14px 20px", borderRadius: "999px", boxShadow: "0 8px 24px rgba(74,17,29,0.25)" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
            Escribir al equipo
          </a>
          {" "}
        </main>
      </div>
    </div>
  );
}
