"use client";

import BotonVisaAprobada from "@/ui2027/portal/BotonVisaAprobada";
import { rutaClase, useProgreso } from "@/ui2027/portal/progreso";
import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { medio } from "@/config/medios";
import { DCLogic, useDC } from "@/ui2027/dc";
import { rutaVisible } from "@/config/interruptores";
import "./Main.css";

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) { super(props); this.state = { hero: false }; }
renderVals() { return {
heroOn: this.state.hero, heroOff: !this.state.hero,
playHero: () => this.setState({ hero: true }),
closeHero: () => this.setState({ hero: false })
}; }
}

export default function Main() {
  const pr = useProgreso();
  const v: any = useDC(Logica);
  return (
    <div className="dc-Main">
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
            <a href={"/portal"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", background: "#4A111D", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
              </svg>
              Inicio
            </a>
            {" "}
            <a href={"/portal/mi-proceso"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", color: "#FBF6F4" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <main style={{ flex: "999 1 640px", minWidth: "0", padding: "40px 48px 64px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px", maxWidth: "1240px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
            <h1 style={{ margin: "0", fontSize: "34px", fontWeight: "500", lineHeight: "1.1" }}>
              {"Hola, "}
              <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                <Nombre />
              </em>
            </h1>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "999px", padding: "0 18px", minWidth: "260px", height: "46px", boxSizing: "border-box" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", flex: "none" }} fill="none" stroke="#5A4448" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <input aria-label="Buscar lecciones" placeholder="Buscar una lección" style={{ border: "none", outline: "none", background: "transparent", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#2A1418", flex: "1", minWidth: "0" }} />
            </label>
          </div>
          <section aria-label="Bienvenida a la plataforma Udreamms, con Uli" style={{ position: "relative", overflow: "hidden", background: "#14080B", color: "#FBF6F4", borderRadius: "28px" }}>
            {v.heroOff && (<>
              <div style={{ position: "relative", minHeight: "520px", display: "flex", alignItems: "center" }}>
                {" "}
                <img src={medio("d7de4519c917bac71bfae70296f40512")} alt="Bienvenida a la plataforma Udreamms, con Uli" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "right center" }} />
                {" "}
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(20,8,11,0.92) 0%, rgba(20,8,11,0.7) 32%, rgba(20,8,11,0) 62%)" }}></span>
                {" "}
                <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "160px", background: "linear-gradient(180deg, rgba(20,8,11,0) 0%, #14080B 100%)" }}></span>
                {" "}
                <div style={{ position: "relative", padding: "56px 56px 72px", maxWidth: "640px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  {" "}
                  <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "600", letterSpacing: "0.32em", color: "#F8CCD7" }}>
                    <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F8CCD7", display: "inline-block" }}></span>
                    EMPIEZA AQUÍ
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "72px", fontWeight: "600", letterSpacing: "0.04em", lineHeight: "0.95", color: "#FBF6F4", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}>
                      BIENVENIDO
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "500", letterSpacing: "0.62em", color: "#E9CFD3" }}>
                      A TU PLATAFORMA UDREAMMS
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                    <span style={{ fontWeight: "700", color: "#F8CCD7" }}>
                      Con Uli
                    </span>
                    <span>
                      ·
                    </span>
                    <span style={{  }}>
                      Bienvenida
                    </span>
                    <span>
                      ·
                    </span>
                    <span style={{  }}>
                      1:54
                    </span>
                  </span>
                  {" "}
                  <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55", color: "#E9CFD3" }}>
                    Qué es Udreamms, en qué te ayudamos y cómo sacarle provecho a cada programa.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
                    <button onClick={v.playHero} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", background: "#FBF6F4", color: "#14080B", border: "none", cursor: "pointer", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "700", fontSize: "18px", padding: "14px 30px 14px 24px", borderRadius: "8px" }}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="#14080B">
                        <path d="M6 3.5l15 8.5-15 8.5z" />
                      </svg>
                      Reproducir
                    </button>
                    <a href={"/portal/programas/proceso-de-visa"} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", background: "rgba(251,246,244,0.22)", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "700", fontSize: "18px", padding: "14px 28px 14px 22px", borderRadius: "8px" }}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                      Mis programas
                    </a>
                  </div>
                </div>
              </div>
            </>)}
            {v.heroOn && (<>
              <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", maxHeight: "82vh", background: "#000" }}>
                <video src={medio("ab4e1dbe0efd2b98e713f29da2dc0305")} poster={medio("d0914c22df870cb5076d2bf704518bef")} controls autoPlay playsInline preload="auto" aria-label="Video de bienvenida a la plataforma Udreamms, con Uli" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#000" }} />
                <button onClick={v.closeHero} aria-label="Cerrar video" style={{ position: "absolute", top: "18px", right: "18px", width: "44px", height: "44px", borderRadius: "50%", border: "none", cursor: "pointer", background: "rgba(20,8,11,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            </>)}
          </section>
          <BotonVisaAprobada />
          <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500" }}>
              Mis programas
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "22px" }}>
              {" "}
              <a href={"/portal/programas/proceso-de-visa"} style={{ display: "flex", flexDirection: "column", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", overflow: "hidden", color: "#2A1418" }}>
                {" "}
                <span style={{ position: "relative", aspectRatio: "16 / 9", display: "block" }}>
                  <img src={medio("d84b68deda9c65cfdefeb06cce3f8cc9")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                </span>
                {" "}
                <span style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {" "}
                  <span style={{ fontSize: "22px", fontWeight: "500" }}>
                    Proceso migratorio
                  </span>
                  {" "}
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#5A4448" }}>
                    9 lecciones · De elegir tu escuela a tu entrevista
                  </span>
                  {" "}
                  <span style={{ height: "5px", borderRadius: "5px", background: "#EBD9D6", display: "block", marginTop: "4px" }}>
                    <span style={{ display: "block", width: `${Math.max(pr.porcentaje, 4)}%`, height: "5px", borderRadius: "5px", background: "#4A111D" }}></span>
                  </span>
                  {" "}
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#4A111D" }}>
                    {pr.actual === 1 && !pr.vista(1) ? "Empezar: lección 1" : `Continuar: lección ${pr.actual}`}
                  </span>
                  {" "}
                </span>
                {" "}
              </a>
              {" "}
              {rutaVisible("/portal/programas/vida-en-estados-unidos") && (
                <a href={"/portal/programas/vida-en-estados-unidos"} style={{ display: "flex", flexDirection: "column", background: "#FFFFFF", border: "1px solid #EBD9D6", borderRadius: "24px", overflow: "hidden", color: "#2A1418" }}>
                  {" "}
                  <span style={{ position: "relative", aspectRatio: "16 / 9", display: "block" }}>
                    <img src={medio("d8fc0f7abbafd69122ab233c96632d72")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                    <span style={{ position: "absolute", inset: "0", background: "rgba(42,20,24,0.5)" }}></span>
                    <span style={{ position: "absolute", left: "18px", top: "18px", display: "flex", alignItems: "center", gap: "8px", background: "#FBF6F4", borderRadius: "999px", padding: "6px 12px", fontSize: "13px", fontWeight: "600", color: "#4A111D" }}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#4A111D" strokeWidth="2.2" strokeLinecap="round">
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                      </svg>
                      Se abre al aprobar tu visa
                    </span>
                  </span>
                  {" "}
                  <span style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: "10px" }}>
                    {" "}
                    <span style={{ fontSize: "22px", fontWeight: "500" }}>
                      Vida en Estados Unidos
                    </span>
                    {" "}
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#5A4448" }}>
                      15 lecciones · Banco, crédito, impuestos y tu estatus
                    </span>
                    {" "}
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#4A111D", marginTop: "15px" }}>
                      Ver qué incluye
                    </span>
                    {" "}
                  </span>
                  {" "}
                </a>
              )}
              {" "}
            </div>
          </section>
          {" "}
          <a href={"/portal/recomienda"} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "24px", background: "#F6E6E3", borderRadius: "24px", padding: "28px 32px", color: "#2A1418" }}>
            <span style={{ width: "56px", height: "56px", borderRadius: "16px", background: "#4A111D", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "26px", height: "26px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
                <path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1zM12 7c1.5-3 5-3 5-1s-3 1-5 1z" />
              </svg>
            </span>
            <span style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A" }}>
                RECOMIENDA Y GANA
              </span>
              <span style={{ fontSize: "24px", fontWeight: "500", lineHeight: "1.2" }}>
                {"¿Conoces a alguien que quiere estudiar en Estados Unidos? "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#99182A" }}>
                  Gana hasta $50
                </em>
              </span>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#5A4448" }}>
                Tu amigo tiene hasta $50 de descuento y tú ganas por cada persona que se inscribe con tu enlace.
              </span>
            </span>
            <span style={{ flex: "none", background: "#4A111D", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", fontWeight: "600", borderRadius: "999px", padding: "14px 24px" }}>
              Compartir mi enlace
            </span>
          </a>
          {" "}
        </main>
      </div>
    </div>
  );
}
