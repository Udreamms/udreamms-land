"use client";

import SiguienteNivelPronto from "@/ui2027/portal/SiguienteNivelPronto";
import { Inicial } from "@/ui2027/portal/Sesion";
import { rutaVisible } from "@/config/interruptores";
import { dinero, useRecomienda } from "@/ui2027/portal/recomienda";
import "./RecomiendaCelular.css";

export default function RecomiendaCelular() {
  const r = useRecomienda();
  return (
    <div className="dc-RecomiendaCelular">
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
        <main style={{ flex: "1", padding: "22px 20px 28px", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "720px" }}>
            <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A" }}>
              OPORTUNIDADES UDREAMMS
            </span>
            <h1 style={{ margin: "0", fontSize: "34px", fontWeight: "500", lineHeight: "1.05" }}>
              {"Recomienda y "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                gana
              </em>
            </h1>
            <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.55", color: "#5A4448" }}>
              ¿Conoces a alguien que quiere estudiar en Estados Unidos? Compártele tu enlace. Tu amigo tiene descuento y tú ganas dinero por cada persona que se inscribe.
            </p>
          </div>
          <section style={{ background: "#4A111D", color: "#FBF6F4", borderRadius: "22px", padding: "22px 18px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
              TU ENLACE PERSONAL
            </span>
            <span style={{ fontSize: "24px", fontWeight: "500", lineHeight: "1.15" }}>
              {"Tu amigo ahorra. "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                Tú ganas.
              </em>
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <span style={{ flex: "1 1 260px", display: "flex", alignItems: "center", background: "#FBF6F4", color: "#2A1418", borderRadius: "14px", padding: "0 18px", minHeight: "52px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", boxSizing: "border-box" }}>
                {r.enlaceVisible}
              </span>
              <a href="#" onClick={(e) => { e.preventDefault(); r.copiar(); }} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderRadius: "14px", padding: "0 22px", minHeight: "52px", flex: "1 1 100%" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#4A111D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="8" y="8" width="12" height="12" rx="2" />
                  <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
                </svg>
                {r.copiado ? "¡Copiado!" : "Copiar enlace"}
              </a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <a href={r.whatsapp} target="_blank" rel="noopener noreferrer" style={{ flex: "1 1 140px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", border: "1px solid rgba(251,246,244,0.4)", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderRadius: "999px", padding: "12px 18px" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#FBF6F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
                  <path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 1.8.8c-.3 1.3-1.3 1.9-2.6 1.6-2.7-.6-5-2.9-5.6-5.6-.3-1.3.3-2.3 1.6-2.6l.8 1.8z" />
                </svg>
                Enviar por WhatsApp
              </a>
              <a href="#" onClick={r.instagram} style={{ flex: "1 1 140px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", border: "1px solid rgba(251,246,244,0.4)", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderRadius: "999px", padding: "12px 18px" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#FBF6F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="4" width="16" height="16" rx="5" />
                  <circle cx="12" cy="12" r="3.5" />
                  <circle cx="16.8" cy="7.2" r="0.8" />
                </svg>
                Compartir en Instagram
              </a>
            </div>
            <div style={{ background: "rgba(251,246,244,0.08)", borderRadius: "14px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", color: "#F8CCD7" }}>
                MENSAJE LISTO PARA ENVIAR
              </span>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.55", color: "#F6E6E3" }}>
                {`“${r.mensaje}”`}
              </span>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "500" }}>
              Lo que ganas
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <div style={{ flex: "1 1 240px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A" }}>
                  PROGRAMA HAZLO TÚ
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  {"Tu amigo paga "}
                  <b>
                    $37
                  </b>
                  {" en vez de $47"}
                </span>
                <span style={{ marginTop: "auto", display: "flex", alignItems: "baseline", gap: "10px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    Tú ganas
                  </span>
                  <span style={{ fontSize: "40px", fontWeight: "500", color: "#4A111D", lineHeight: "1" }}>
                    $10
                  </span>
                </span>
              </div>
              <div style={{ flex: "1 1 240px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A" }}>
                  PLAN ESENCIAL O LLEGADA
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.5", color: "#5A4448" }}>
                  {"Tu amigo tiene "}
                  <b>
                    $50
                  </b>
                  {" de descuento en su plan"}
                </span>
                <span style={{ marginTop: "auto", display: "flex", alignItems: "baseline", gap: "10px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                    Tú ganas
                  </span>
                  <span style={{ fontSize: "40px", fontWeight: "500", color: "#4A111D", lineHeight: "1" }}>
                    $50
                  </span>
                </span>
              </div>
              <div style={{ flex: "1 1 100%", background: "#F6E6E3", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
                    <path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1zM12 7c1.5-3 5-3 5-1s-3 1-5 1z" />
                  </svg>
                  <span style={{ fontSize: "19px", fontWeight: "500" }}>
                    {"Invita a 3 amigos a Hazlo tú y se abre gratis "}
                    <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                      Vida en Estados Unidos
                    </em>
                  </span>
                </span>
                <span style={{ display: "flex", gap: "8px" }}>
                  {[0, 1, 2].map((i) => (
                    <span key={i} style={{ flex: "1", height: "8px", borderRadius: "8px", background: i < r.resumen.hazloTu ? "#4A111D" : "#E9CFD3" }}></span>
                  ))}
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                  {r.resumen.hazloTu >= 3 ? "¡Listo! Ya se abrió Vida en Estados Unidos." : `Llevas ${r.resumen.hazloTu} de 3. Te faltan ${3 - r.resumen.hazloTu} ${3 - r.resumen.hazloTu === 1 ? "amigo" : "amigos"}.`}
                </span>
              </div>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "500" }}>
              Cómo funciona
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px" }}>
                <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", color: "#99182A", lineHeight: "1" }}>
                  01
                </span>
                <span style={{ fontSize: "18px", fontWeight: "500" }}>
                  Comparte tu enlace
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                  Por WhatsApp, Instagram o donde quieras. El mensaje ya está escrito.
                </span>
              </div>
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px" }}>
                <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", color: "#99182A", lineHeight: "1" }}>
                  02
                </span>
                <span style={{ fontSize: "18px", fontWeight: "500" }}>
                  Tu amigo se inscribe
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                  Entra con tu enlace y queda registrado a tu nombre. Tiene $10 de descuento en Hazlo tú o $50 en Esencial y Llegada.
                </span>
              </div>
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "8px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "22px" }}>
                <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "30px", color: "#99182A", lineHeight: "1" }}>
                  03
                </span>
                <span style={{ fontSize: "18px", fontWeight: "500" }}>
                  Cuando paga, ganas
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                  Ves cada paso aquí y cobras tu dinero en tu país.
                </span>
              </div>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "500" }}>
              Tu avance
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <div style={{ flex: "1 1 40%", boxSizing: "border-box", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "34px", fontWeight: "500", color: "#4A111D", lineHeight: "1" }}>
                  {r.resumen.invitados}
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                  Invitados
                </span>
              </div>
              <div style={{ flex: "1 1 40%", boxSizing: "border-box", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "34px", fontWeight: "500", color: "#4A111D", lineHeight: "1" }}>
                  {r.resumen.enProceso}
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                  En proceso
                </span>
              </div>
              <div style={{ flex: "1 1 40%", boxSizing: "border-box", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "34px", fontWeight: "500", color: "#4A111D", lineHeight: "1" }}>
                  {r.resumen.compraron}
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                  Compraron
                </span>
              </div>
              <div style={{ flex: "1 1 40%", boxSizing: "border-box", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "34px", fontWeight: "500", color: "#99182A", lineHeight: "1" }}>
                  {dinero(r.resumen.ganado)}
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#5A4448" }}>
                  Ganado
                </span>
              </div>
            </div>
            <div style={{ background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "18px", padding: "4px 16px" }}>
              {r.amigos.map((a, i) => (              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px 0", borderTop: "1px solid #EBD9D6" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px", flex: "1", minWidth: "0" }}>
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    {a.nombre}
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#5A4448" }}>
                    {a.donde}
                  </span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "600", background: (a.estado === "Disponible" || a.estado === "Pagado") ? "#E7F1EA" : "#FFF4DF", color: (a.estado === "Disponible" || a.estado === "Pagado") ? "#2E6B45" : "#8A5A00", borderRadius: "999px", padding: "3px 9px" }}>
                    {a.estado}
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#4A111D" }}>
                    {dinero(a.ganas)}
                  </span>
                </span>
              </div>
              ))}
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "500" }}>
              Cómo cobras
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              <div style={{ flex: "2 1 320px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <span style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#F6E6E3", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="16" rx="2" />
                      <path d="M3 10h18M8 3v4M16 3v4" />
                    </svg>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "17px", fontWeight: "500" }}>
                      Cuándo
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                      Tu ganancia queda disponible 7 días después de la compra de tu amigo. Pagamos los días 1 y 15 de cada mes.
                    </span>
                  </span>
                </div>
                <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <span style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#F6E6E3", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="6" width="18" height="13" rx="2" />
                      <path d="M3 10h18M7 15h4" />
                    </svg>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "17px", fontWeight: "500" }}>
                      Cómo
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                      Por PayPal o transferencia a tu banco, en tu país.
                    </span>
                  </span>
                </div>
                <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <span style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#F6E6E3", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#99182A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "17px", fontWeight: "500" }}>
                      Importante
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#5A4448" }}>
                      Las ganancias son para quienes viven fuera de Estados Unidos. Si llegas con visa de estudiante F-1, se pausan: esa visa no permite recibir comisiones.
                    </span>
                  </span>
                </div>
              </div>
              <div style={{ flex: "1 1 260px", background: "#4A111D", color: "#FBF6F4", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                  DISPONIBLE PARA COBRAR
                </span>
                <span style={{ fontSize: "44px", fontWeight: "500", lineHeight: "1" }}>
                  {`$${r.resumen.disponible}`}
                </span>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", fontWeight: "600", color: "#F6E6E3", marginTop: "6px" }}>
                  Recibir mi pago por
                  <select value={r.metodo} onChange={(e) => r.setMetodo(e.target.value)} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", background: "#FBF6F4", border: "none", borderRadius: "12px", padding: "12px 14px" }}>
                    <option value="">
                      Elige un método
                    </option>
                    <option>
                      PayPal
                    </option>
                    <option>
                      Transferencia bancaria
                    </option>
                  </select>
                </label>
                <a href={r.enlacePago} onClick={r.pedirPago} target="_blank" rel="noopener noreferrer" style={{ textAlign: "center", background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderRadius: "999px", padding: "13px 20px", marginTop: "4px" }}>
                  Solicitar mi pago
                </a>
              </div>
            </div>
          </section>
          <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", lineHeight: "1.5", color: "#8A6F73" }}>
            Ganas solo cuando tu amigo paga con tu enlace. No necesitas comprar ningún programa para recomendar.
          </p>
        </main>
        <nav aria-label="Menú principal" style={{ position: "sticky", bottom: "0", zIndex: "5", display: "flex", background: "#4A111D", borderTop: "1px solid rgba(251,246,244,0.12)", paddingBottom: "14px" }}>
          <a href={"/portal"} aria-label="Inicio" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "500", textAlign: "center", lineHeight: "1.1" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
            </svg>
            Inicio
          </a>
          <a href={"/portal/mi-proceso"} aria-label="Mi proceso" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "10px 2px 8px", color: "rgba(251,246,244,0.65)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "10px", fontWeight: "500", textAlign: "center", lineHeight: "1.1" }}>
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
