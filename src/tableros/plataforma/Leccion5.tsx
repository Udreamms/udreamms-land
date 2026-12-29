"use client";

import VideoProtegido from "@/ui2027/portal/VideoProtegido";
import { rutaClase, useProgreso } from "@/ui2027/portal/progreso";
import { Inicial } from "@/ui2027/portal/Sesion";
import { medio } from "@/config/medios";
import "./Leccion5.css";

export default function Leccion5() {
  const pr = useProgreso();
  return (
    <div className="dc-Leccion5">
      <div style={{ minHeight: "100vh", background: "#FBF6F4", fontFamily: "Jost, Helvetica, sans-serif", color: "#2A1418" }}>
        <header style={{ borderBottom: "1px solid #EBD9D6" }}>
          <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "14px 40px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
            {" "}
            <a href={"/portal/programas/proceso-de-visa"} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "500" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
              Proceso migratorio
            </a>
            {" "}
            <span style={{ color: "#C79AA2" }}>
              /
            </span>
            {" "}
            <span style={{ fontSize: "15px", color: "#5A4448" }}>
              Lección 6 · Tu entrevista
            </span>
            {" "}
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "12px" }}>
              <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: "30px", height: "30px", flex: "none" }}>
                <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke="#4A111D" strokeWidth="20" strokeLinecap="round" />
                <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
              </svg>
              <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#4A111D", border: "2px solid #F8CCD7", color: "#FBF6F4", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "14px", boxSizing: "border-box" }}>
                <Inicial />
              </span>
            </div>
          </div>
        </header>
        <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "32px 40px 72px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
          <main style={{ flex: "999 1 640px", minWidth: "0", display: "flex", flexDirection: "column", gap: "26px" }}>
            <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "24px", overflow: "hidden", background: "#000" }}>
              <VideoProtegido id="aa68ac8bb445582cfef05df44c15fc83" poster={medio("12a7b7311cdf25354e6b9731327247ce")} controls playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#000" }} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "640px" }}>
                {" "}
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                  LECCIÓN 6
                </span>
                {" "}
                <h1 style={{ margin: "0", fontSize: "40px", fontWeight: "500", lineHeight: "1.1" }}>
                  {"Tu "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.1em", color: "#99182A" }}>
                    entrevista
                  </em>
                </h1>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button type="button" aria-pressed={pr.vista(6)} onClick={() => pr.marcar(6)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", color: "#4A111D", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "999px", padding: "13px 22px", cursor: "pointer", ...(pr.vista(6) ? { background: "#4A111D", color: "#FBF6F4", borderColor: "#4A111D" } : {}) }}>
                  {pr.vista(6) ? "✓ Vista" : "Marcar como vista"}
                </button>
                {" "}
                <a href={"/portal/programas/proceso-de-visa/clase-7"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "13px 22px" }}>
                  Siguiente lección →
                </a>
                {" "}
              </div>
            </div>
            <section aria-label="En esta lección aprenderás" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ fontSize: "20px", fontWeight: "500" }}>
                En esta lección aprenderás
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <div style={{ flex: "1 1 200px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", lineHeight: "1", color: "#99182A" }}>
                    01
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                    Cómo es el día de tu entrevista, de principio a fin
                  </span>
                </div>
                <div style={{ flex: "1 1 200px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", lineHeight: "1", color: "#99182A" }}>
                    02
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                    Cuánto dura y cuántas preguntas te hacen
                  </span>
                </div>
                <div style={{ flex: "1 1 200px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", lineHeight: "1", color: "#99182A" }}>
                    03
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#2A1418" }}>
                    Qué llevar en tu carpeta y en qué orden
                  </span>
                </div>
              </div>
            </section>
            <section aria-label="Tu siguiente paso" style={{ background: "#4A111D", color: "#FBF6F4", borderRadius: "26px", padding: "32px", display: "flex", flexDirection: "column", gap: "22px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "600px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.18em", color: "#F8CCD7" }}>
                  TU SIGUIENTE PASO
                </span>
                <span style={{ fontSize: "32px", fontWeight: "500", lineHeight: "1.1" }}>
                  {"Lleva tu "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                    carpeta
                  </em>
                </span>
                <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.55", color: "#E9CFD3" }}>
                  Marca cada documento a medida que lo tengas impreso. Llévalos en este orden el día de tu entrevista.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <div style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7" }}>
                    OBLIGATORIOS
                  </span>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "10px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        1
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Formulario I-20
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        2
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Carta de aceptación
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        3
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Pasaporte
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        4
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Cédula de identidad
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        5
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Pago SEVIS (I-901)
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        6
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Confirmación DS-160
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        7
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Cita en la embajada
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        8
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Estado de cuenta bancario
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        9
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Foto 5 x 5 cm
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        10
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Affidavit of Support
                        </span>
                      </span>
                    </label>
                  </div>
                  <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7", marginTop: "10px" }}>
                    DOCUMENTOS DE APOYO
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3", marginTop: "-6px" }}>
                    Muestran tus lazos con tu país. Lleva los que apliquen a tu caso.
                  </span>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "10px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        11
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Certificado de matrimonio
                        </span>
                        <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                          Si viajas con tu cónyuge o estás casado
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        12
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Certificado de nacimiento de tus hijos
                        </span>
                        <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                          Si tienes hijos menores de edad
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        13
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Certificado laboral
                        </span>
                        <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                          Carta de tu empleador que confirma que trabajas ahí
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        14
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Permiso sin goce de sueldo
                        </span>
                        <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                          Si tu trabajo te guarda el puesto mientras estudias
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        15
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Registro de tu empresa
                        </span>
                        <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                          Si eres dueño de un negocio
                        </span>
                      </span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "rgba(251,246,244,0.07)", border: "1px solid rgba(251,246,244,0.16)", borderRadius: "14px", cursor: "pointer" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#F8CCD7", flex: "none" }} />
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#F8CCD7", fontWeight: "600", width: "20px", flex: "none" }}>
                        16
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "16px" }}>
                          Escritura de propiedad
                        </span>
                        <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                          Si eres dueño de una casa, terreno o local
                        </span>
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </section>
          </main>
          <aside style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "22px", overflow: "hidden" }}>
              <div style={{ padding: "20px 22px", display: "flex", flexDirection: "column", gap: "10px", borderBottom: "1px solid #EBD9D6" }}>
                {" "}
                <span style={{ fontSize: "18px", fontWeight: "500" }}>
                  Proceso migratorio
                </span>
                {" "}
                <span style={{ height: "5px", borderRadius: "5px", background: "#F6E6E3", display: "block" }}>
                  <span style={{ display: "block", width: "67%", height: "5px", borderRadius: "5px", background: "#4A111D" }}></span>
                </span>
                {" "}
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                  6 de 9 lecciones
                </span>
                {" "}
              </div>
              <div style={{ display: "flex", flexDirection: "column", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px" }}>
                <a href={"/portal/programas/proceso-de-visa/clase-1"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    1 Bienvenida
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    1:40
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-2"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    2 Elige tu escuela y aplica
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    3:50
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-3"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    3 Tarifa SEVIS
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    3:16
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-4"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    4 DS-160
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    3:12
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-5"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", color: "#5A4448" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    5 Paga y agenda tu cita
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    3:00
                  </span>
                </a>
                <div style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center", background: "#F6E6E3", fontWeight: "600" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="#4A111D">
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                  <span style={{ flex: "1" }}>
                    6 Tu entrevista
                  </span>
                  <span>
                    3:12
                  </span>
                </div>
                <a href={"/portal/programas/proceso-de-visa/clase-7"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ width: "18px", height: "18px", borderRadius: "50%", border: "2px solid #C79AA2", boxSizing: "border-box", flex: "none" }}></span>
                  <span style={{ flex: "1" }}>
                    7 Las preguntas del cónsul
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    3:05
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-8"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ width: "18px", height: "18px", borderRadius: "50%", border: "2px solid #C79AA2", boxSizing: "border-box", flex: "none" }}></span>
                  <span style={{ flex: "1" }}>
                    8 Si te niegan la visa
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    2:38
                  </span>
                </a>
                <a href={"/portal/programas/proceso-de-visa/clase-9"} style={{ padding: "13px 22px", display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ width: "18px", height: "18px", borderRadius: "50%", border: "2px solid #C79AA2", boxSizing: "border-box", flex: "none" }}></span>
                  <span style={{ flex: "1" }}>
                    9 Prepara tu viaje
                  </span>
                  <span style={{ color: "#5A4448" }}>
                    2:49
                  </span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
