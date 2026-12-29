"use client";

import VideoProtegido from "@/ui2027/portal/VideoProtegido";
import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { medio } from "@/config/medios";
import { DCLogic, useDC } from "@/ui2027/dc";
import { rutaVisible } from "@/config/interruptores";
import "./Recomendados.css";

// Lógica copiada del tablero.
class Logica extends DCLogic {
constructor(props) { super(props); this.state = { bancos: false, b11: false, part: 1, hero: false }; }
renderVals() {
return {
heroOn: this.state.hero, heroOff: !this.state.hero,
playHero: () => this.setState({ hero: true }),
closeHero: () => this.setState({ hero: false }),
showBancos: this.state.bancos,
openBancos: () => this.setState({ bancos: true, b11: false }),
closeBancos: () => this.setState({ bancos: false }),
showB11: this.state.b11,
p1On: this.state.part === 1, p1Off: this.state.part !== 1,
p2On: this.state.part === 2, p2Off: this.state.part !== 2,
p3On: this.state.part === 3, p3Off: this.state.part !== 3,
p4On: this.state.part === 4, p4Off: this.state.part !== 4,
playP1: () => this.setState({ part: 1 }),
playP2: () => this.setState({ part: 2 }),
playP3: () => this.setState({ part: 3 }),
playP4: () => this.setState({ part: 4 }),
openB11: () => this.setState({ b11: true, bancos: false, part: 1 }),
closeB11: () => this.setState({ b11: false })
};
}
}

export default function Recomendados() {
  const v: any = useDC(Logica);
  return (
    <div className="dc-Recomendados">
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
              <a href={"/portal/siguiente-nivel"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", background: "#4A111D", color: "#FBF6F4" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <main style={{ flex: "999 1 640px", minWidth: "0", background: "#14080B", color: "#FBF6F4", display: "flex", flexDirection: "column", gap: "32px", paddingBottom: "64px" }}>
          <section aria-label="Presentación de Masterclass" style={{ position: "relative", overflow: "hidden", background: "#14080B" }}>
            {v.heroOff && (<>
              <div style={{ position: "relative", minHeight: "640px", display: "flex", alignItems: "center" }}>
                {" "}
                <img src={medio("ae011900224b17eef08636e76951248c")} alt="Val y Rus, cofundadores de Udreamms" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "right center" }} />
                {" "}
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(20,8,11,0.92) 0%, rgba(20,8,11,0.7) 32%, rgba(20,8,11,0) 62%)" }}></span>
                {" "}
                <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "160px", background: "linear-gradient(180deg, rgba(20,8,11,0) 0%, #14080B 100%)" }}></span>
                {" "}
                <div style={{ position: "relative", padding: "64px 56px 88px", maxWidth: "560px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  {" "}
                  <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "600", letterSpacing: "0.32em", color: "#F8CCD7" }}>
                    <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F8CCD7", display: "inline-block" }}></span>
                    SIGUIENTE NIVEL
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "76px", fontWeight: "600", letterSpacing: "0.04em", lineHeight: "0.95", color: "#FBF6F4", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}>
                      MASTERCLASS
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "500", letterSpacing: "0.62em", color: "#E9CFD3" }}>
                      UDREAMMS
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                    <span style={{ fontWeight: "700", color: "#F8CCD7" }}>
                      Con Val y Rus
                    </span>
                    <span>
                      ·
                    </span>
                    <span>
                      Presentación
                    </span>
                    <span>
                      ·
                    </span>
                    <span>
                      2:32
                    </span>
                    <span style={{ border: "1px solid rgba(251,246,244,0.45)", borderRadius: "4px", padding: "1px 6px", fontSize: "12px" }}>
                      8 programas
                    </span>
                  </span>
                  {" "}
                  <p style={{ margin: "0", fontSize: "26px", fontWeight: "500", lineHeight: "1.2", color: "#FBF6F4" }}>
                    {"Si no entiendes cómo funciona Estados Unidos, nunca vas a "}
                    <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                      crecer
                    </em>
                    {" en este país."}
                  </p>
                  <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55", color: "#E9CFD3" }}>
                    Negocios, bancos, crédito, inversiones e impuestos: aquí aprenderás lo que nadie te explicó cuando llegaste.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
                    <button onClick={v.playHero} style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#FBF6F4", color: "#14080B", border: "none", cursor: "pointer", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "700", fontSize: "18px", padding: "14px 30px 14px 24px", borderRadius: "8px" }}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="#14080B">
                        <path d="M6 3.5l15 8.5-15 8.5z" />
                      </svg>
                      Reproducir
                    </button>
                    {" "}
                    {rutaVisible("/portal/siguiente-nivel/planes") && (
                      <a href={"/portal/siguiente-nivel/planes"} style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "rgba(251,246,244,0.22)", color: "#FBF6F4", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "700", fontSize: "18px", padding: "14px 28px 14px 22px", borderRadius: "8px" }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px" }} fill="none" stroke="#FBF6F4" strokeWidth="2" strokeLinecap="round">
                          <circle cx="12" cy="12" r="9.5" />
                          <path d="M12 11v6M12 7.5v.5" />
                        </svg>
                        Más información
                      </a>
                    )}
                    {" "}
                  </div>
                </div>
              </div>
            </>)}
            {v.heroOn && (<>
              <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", maxHeight: "82vh", background: "#000" }}>
                <video id="presentacion" src={medio("733ac70c388ef039450388ada6e63061")} poster={medio("fc230e884aab6f06ed341edd1f74c65a")} controls autoPlay playsInline preload="auto" aria-label="Presentación de Masterclass Udreamms, con Val" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#000" }} />
                <button onClick={v.closeHero} aria-label="Cerrar video" style={{ position: "absolute", top: "18px", right: "18px", width: "44px", height: "44px", borderRadius: "50%", border: "none", cursor: "pointer", background: "rgba(20,8,11,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            </>)}
          </section>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", padding: "0 48px" }}>
            <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "#F8CCD7", color: "#4A111D" }}>
              Todas
            </a>
            <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "rgba(251,246,244,0.08)", color: "#FBF6F4", border: "1px solid rgba(251,246,244,0.18)" }}>
              Desarrollo personal
            </a>
            <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "rgba(251,246,244,0.08)", color: "#FBF6F4", border: "1px solid rgba(251,246,244,0.18)" }}>
              Fuentes de ingreso
            </a>
            <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "rgba(251,246,244,0.08)", color: "#FBF6F4", border: "1px solid rgba(251,246,244,0.18)" }}>
              Habilidades online
            </a>
            <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "rgba(251,246,244,0.08)", color: "#FBF6F4", border: "1px solid rgba(251,246,244,0.18)" }}>
              Negocios y herramientas
            </a>
            <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "rgba(251,246,244,0.08)", color: "#FBF6F4", border: "1px solid rgba(251,246,244,0.18)" }}>
              Bancos
            </a>
            <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "rgba(251,246,244,0.08)", color: "#FBF6F4", border: "1px solid rgba(251,246,244,0.18)" }}>
              Crédito
            </a>
            <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "rgba(251,246,244,0.08)", color: "#FBF6F4", border: "1px solid rgba(251,246,244,0.18)" }}>
              Impuestos
            </a>
            <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", borderRadius: "999px", padding: "9px 16px", background: "rgba(251,246,244,0.08)", color: "#FBF6F4", border: "1px solid rgba(251,246,244,0.18)" }}>
              Inversiones
            </a>
          </div>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 14px", padding: "0 48px" }}>
              <h2 style={{ margin: "0", fontSize: "24px", fontWeight: "500", color: "#FBF6F4" }}>
                Continúa donde te quedaste
              </h2>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                Tu avance
              </span>
            </div>
            <div style={{ display: "flex", gap: "18px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a href={"#"} style={{ flex: "0 0 300px", display: "flex", flexDirection: "column", gap: "10px", color: "#FBF6F4" }}>
                <span style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "12px", overflow: "hidden", display: "block" }}>
                  <img src={medio("c7293ef4077d5d403c4a8c7b7a371de8")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "rgba(20,8,11,0.35)" }}></span>
                  <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "46px", height: "46px", borderRadius: "50%", background: "rgba(20,8,11,0.55)", border: "2px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", marginLeft: "2px" }} fill="#FBF6F4">
                      <path d="M6 3.5l15 8.5-15 8.5z" />
                    </svg>
                  </span>
                  <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "5px", background: "rgba(251,246,244,0.25)" }}>
                    <span style={{ display: "block", width: "56%", height: "5px", background: "#F8CCD7" }}></span>
                  </span>
                </span>
                <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                  La importancia de tener un buen crédito en USA (te califica como persona)
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                  Crédito · Capítulo 2 · quedan 18 min
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 300px", display: "flex", flexDirection: "column", gap: "10px", color: "#FBF6F4" }}>
                <span style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "12px", overflow: "hidden", display: "block" }}>
                  <img src={medio("9a3f90330b2a900f5b38123b03fe23be")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "rgba(20,8,11,0.35)" }}></span>
                  <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "46px", height: "46px", borderRadius: "50%", background: "rgba(20,8,11,0.55)", border: "2px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", marginLeft: "2px" }} fill="#FBF6F4">
                      <path d="M6 3.5l15 8.5-15 8.5z" />
                    </svg>
                  </span>
                  <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "5px", background: "rgba(251,246,244,0.25)" }}>
                    <span style={{ display: "block", width: "34%", height: "5px", background: "#F8CCD7" }}></span>
                  </span>
                </span>
                <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                  Renta tu auto con Turo
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                  Fuentes de ingreso · Capítulo 4 · quedan 25 min
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 300px", display: "flex", flexDirection: "column", gap: "10px", color: "#FBF6F4" }}>
                <span style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "12px", overflow: "hidden", display: "block" }}>
                  <img src={medio("7d3371108a5222368282f3d2adb110a6")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "rgba(20,8,11,0.35)" }}></span>
                  <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "46px", height: "46px", borderRadius: "50%", background: "rgba(20,8,11,0.55)", border: "2px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", marginLeft: "2px" }} fill="#FBF6F4">
                      <path d="M6 3.5l15 8.5-15 8.5z" />
                    </svg>
                  </span>
                  <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "5px", background: "rgba(251,246,244,0.25)" }}>
                    <span style={{ display: "block", width: "87%", height: "5px", background: "#F8CCD7" }}></span>
                  </span>
                </span>
                <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                  Entiende los productos bancarios simples
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                  Bancos · Capítulo 2 · quedan 6 min
                </span>
              </a>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 14px", padding: "0 48px" }}>
              <h2 style={{ margin: "0", fontSize: "24px", fontWeight: "500", color: "#FBF6F4" }}>
                Recomendado para ti
              </h2>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                Siempre en el orden de cada programa
              </span>
            </div>
            <div style={{ display: "flex", gap: "18px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a href={"#"} style={{ flex: "0 0 300px", display: "flex", flexDirection: "column", gap: "10px", color: "#FBF6F4" }}>
                <span style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "12px", overflow: "hidden", display: "block" }}>
                  <img src={medio("096214526d5c831fd6bc190a6317f398")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "rgba(20,8,11,0.35)" }}></span>
                  <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.06em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                    PORQUE TERMINASTE BANCOS
                  </span>
                  <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "46px", height: "46px", borderRadius: "50%", background: "rgba(20,8,11,0.55)", border: "2px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", marginLeft: "2px" }} fill="#FBF6F4">
                      <path d="M6 3.5l15 8.5-15 8.5z" />
                    </svg>
                  </span>
                </span>
                <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                  ¿Qué es el crédito?
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                  Masterclass de Crédito · Capítulo 1
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 300px", display: "flex", flexDirection: "column", gap: "10px", color: "#FBF6F4" }}>
                <span style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "12px", overflow: "hidden", display: "block" }}>
                  <img src={medio("fa028c531cbb8db5ad45a777f6ce2777")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "rgba(20,8,11,0.35)" }}></span>
                  <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.06em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                    SIGUE TU PROGRAMA
                  </span>
                  <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "46px", height: "46px", borderRadius: "50%", background: "rgba(20,8,11,0.55)", border: "2px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", marginLeft: "2px" }} fill="#FBF6F4">
                      <path d="M6 3.5l15 8.5-15 8.5z" />
                    </svg>
                  </span>
                </span>
                <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                  Entrega paquetes con Amazon Flex
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                  Masterclass de Fuentes de ingreso · Capítulo 5
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 300px", display: "flex", flexDirection: "column", gap: "10px", color: "#FBF6F4" }}>
                <span style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "12px", overflow: "hidden", display: "block" }}>
                  <img src={medio("46ce80f2971b8f5938bd46797d184977")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "rgba(20,8,11,0.35)" }}></span>
                  <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.06em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                    EMPIEZA AQUÍ
                  </span>
                  <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "46px", height: "46px", borderRadius: "50%", background: "rgba(20,8,11,0.55)", border: "2px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "16px", height: "16px", marginLeft: "2px" }} fill="#FBF6F4">
                      <path d="M6 3.5l15 8.5-15 8.5z" />
                    </svg>
                  </span>
                </span>
                <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "1.25" }}>
                  La importancia de invertir
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                  Masterclass de Inversiones · Capítulo 1
                </span>
              </a>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 14px", padding: "0 48px" }}>
              <h2 style={{ margin: "0", fontSize: "24px", fontWeight: "500", color: "#FBF6F4" }}>
                Top de programas en Udreamms
              </h2>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                Los más vistos esta semana
              </span>
            </div>
            <div style={{ display: "flex", gap: "26px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a href={"#"} style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end", color: "#FBF6F4" }}>
                <span aria-hidden="true" style={{ fontSize: "170px", fontWeight: "600", lineHeight: "0.78", color: "#14080B", WebkitTextStroke: "3px #99182A", marginRight: "-22px", letterSpacing: "-0.06em" }}>
                  1
                </span>
                <span style={{ position: "relative", width: "168px", aspectRatio: "3 / 4.3", borderRadius: "12px", overflow: "hidden", display: "block", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
                  <img src={medio("8b13b0c60c9a5fedec5f7702e332fb37")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 30%, rgba(20,8,11,0.95) 100%)" }}></span>
                  <span style={{ position: "absolute", left: "12px", right: "12px", bottom: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                      MASTERCLASS
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "500", lineHeight: "1.2" }}>
                      La ruta para crear un negocio de $0 a $1K
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", color: "#E9CFD3" }}>
                      9 capítulos
                    </span>
                  </span>
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end", color: "#FBF6F4" }}>
                <span aria-hidden="true" style={{ fontSize: "170px", fontWeight: "600", lineHeight: "0.78", color: "#14080B", WebkitTextStroke: "3px #99182A", marginRight: "-22px", letterSpacing: "-0.06em" }}>
                  2
                </span>
                <span style={{ position: "relative", width: "168px", aspectRatio: "3 / 4.3", borderRadius: "12px", overflow: "hidden", display: "block", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
                  <img src={medio("b2ef00b05e5c051fa8456aef68982518")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 30%, rgba(20,8,11,0.95) 100%)" }}></span>
                  <span style={{ position: "absolute", left: "12px", right: "12px", bottom: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                      MASTERCLASS
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "500", lineHeight: "1.2" }}>
                      Crédito
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", color: "#E9CFD3" }}>
                      6 capítulos
                    </span>
                  </span>
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end", color: "#FBF6F4" }}>
                <span aria-hidden="true" style={{ fontSize: "170px", fontWeight: "600", lineHeight: "0.78", color: "#14080B", WebkitTextStroke: "3px #99182A", marginRight: "-22px", letterSpacing: "-0.06em" }}>
                  3
                </span>
                <span style={{ position: "relative", width: "168px", aspectRatio: "3 / 4.3", borderRadius: "12px", overflow: "hidden", display: "block", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
                  <img src={medio("cec37751bc3a9426774afe96bf98b9cc")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 30%, rgba(20,8,11,0.95) 100%)" }}></span>
                  <span style={{ position: "absolute", left: "12px", right: "12px", bottom: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                      MASTERCLASS
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "500", lineHeight: "1.2" }}>
                      Fuentes de ingreso
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", color: "#E9CFD3" }}>
                      7 capítulos
                    </span>
                  </span>
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end", color: "#FBF6F4" }}>
                <span aria-hidden="true" style={{ fontSize: "170px", fontWeight: "600", lineHeight: "0.78", color: "#14080B", WebkitTextStroke: "3px #99182A", marginRight: "-22px", letterSpacing: "-0.06em" }}>
                  4
                </span>
                <span style={{ position: "relative", width: "168px", aspectRatio: "3 / 4.3", borderRadius: "12px", overflow: "hidden", display: "block", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
                  <img src={medio("d8c3ef95ec39c25cd41142120c6585c3")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 30%, rgba(20,8,11,0.95) 100%)" }}></span>
                  <span style={{ position: "absolute", left: "12px", right: "12px", bottom: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                      MASTERCLASS
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "500", lineHeight: "1.2" }}>
                      Bancos
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", color: "#E9CFD3" }}>
                      5 capítulos
                    </span>
                  </span>
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end", color: "#FBF6F4" }}>
                <span aria-hidden="true" style={{ fontSize: "170px", fontWeight: "600", lineHeight: "0.78", color: "#14080B", WebkitTextStroke: "3px #99182A", marginRight: "-22px", letterSpacing: "-0.06em" }}>
                  5
                </span>
                <span style={{ position: "relative", width: "168px", aspectRatio: "3 / 4.3", borderRadius: "12px", overflow: "hidden", display: "block", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
                  <img src={medio("57cc07affd503a5f285bd31966a5fc2b")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 30%, rgba(20,8,11,0.95) 100%)" }}></span>
                  <span style={{ position: "absolute", left: "12px", right: "12px", bottom: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                      MASTERCLASS
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "500", lineHeight: "1.2" }}>
                      Inversiones
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", color: "#E9CFD3" }}>
                      5 capítulos
                    </span>
                  </span>
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end", color: "#FBF6F4" }}>
                <span aria-hidden="true" style={{ fontSize: "170px", fontWeight: "600", lineHeight: "0.78", color: "#14080B", WebkitTextStroke: "3px #99182A", marginRight: "-22px", letterSpacing: "-0.06em" }}>
                  6
                </span>
                <span style={{ position: "relative", width: "168px", aspectRatio: "3 / 4.3", borderRadius: "12px", overflow: "hidden", display: "block", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
                  <img src={medio("895b8f6c5d0dd8aaeb8c0e705b18225c")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 30%, rgba(20,8,11,0.95) 100%)" }}></span>
                  <span style={{ position: "absolute", left: "12px", right: "12px", bottom: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                      MASTERCLASS
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "500", lineHeight: "1.2" }}>
                      Impuestos
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", color: "#E9CFD3" }}>
                      5 capítulos
                    </span>
                  </span>
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end", color: "#FBF6F4" }}>
                <span aria-hidden="true" style={{ fontSize: "170px", fontWeight: "600", lineHeight: "0.78", color: "#14080B", WebkitTextStroke: "3px #99182A", marginRight: "-22px", letterSpacing: "-0.06em" }}>
                  7
                </span>
                <span style={{ position: "relative", width: "168px", aspectRatio: "3 / 4.3", borderRadius: "12px", overflow: "hidden", display: "block", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
                  <img src={medio("54ff471216848d4ce82d07b71ddc5cfd")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 30%, rgba(20,8,11,0.95) 100%)" }}></span>
                  <span style={{ position: "absolute", left: "12px", right: "12px", bottom: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                      MASTERCLASS
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "500", lineHeight: "1.2" }}>
                      Habilidades online
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", color: "#E9CFD3" }}>
                      4 capítulos
                    </span>
                  </span>
                </span>
              </a>
              <a href={"#"} style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end", color: "#FBF6F4" }}>
                <span aria-hidden="true" style={{ fontSize: "170px", fontWeight: "600", lineHeight: "0.78", color: "#14080B", WebkitTextStroke: "3px #99182A", marginRight: "-22px", letterSpacing: "-0.06em" }}>
                  8
                </span>
                <span style={{ position: "relative", width: "168px", aspectRatio: "3 / 4.3", borderRadius: "12px", overflow: "hidden", display: "block", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
                  <img src={medio("0efb04a00c2e12347d719606492f9431")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 30%, rgba(20,8,11,0.95) 100%)" }}></span>
                  <span style={{ position: "absolute", left: "12px", right: "12px", bottom: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                      MASTERCLASS
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "500", lineHeight: "1.2" }}>
                      Desarrollo personal
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", color: "#E9CFD3" }}>
                      7 capítulos
                    </span>
                  </span>
                </span>
              </a>
            </div>
          </section>
          <section style={{ margin: "0 48px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px 32px", padding: "30px 34px", borderRadius: "22px", background: "linear-gradient(110deg, #99182A 0%, #4A111D 55%, #2A1418 100%)", border: "1px solid rgba(248,204,215,0.3)" }}>
            <div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.2em", color: "#F8CCD7" }}>
                MEJORA TU PLAN
              </span>
              <span style={{ fontSize: "28px", fontWeight: "500", lineHeight: "1.15" }}>
                Desbloquea todas las masterclasses completas
              </span>
              <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", color: "#F6E6E3" }}>
                Los 8 programas, de principio a fin, con su material descargable. Acceso por 3 meses.
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px" }}>
              <span style={{ fontSize: "34px", fontWeight: "500", lineHeight: "1" }}>
                {"$97 "}
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#F6E6E3" }}>
                  pago único
                </span>
              </span>
              {rutaVisible("/portal/siguiente-nivel/planes") && (
                <a href={"/portal/siguiente-nivel/planes"} style={{ background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "14px 26px", borderRadius: "999px" }}>
                  Mejorar mi plan
                </a>
              )}
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "10px 24px", padding: "0 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "760px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                  MASTERCLASS
                </span>
                <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500", color: "#FBF6F4" }}>
                  Desarrollo personal
                </h2>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                  Primero tu mente: diseña la vida que quieres y conviértete en la persona capaz de lograrla.
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                  Con Val, tu anfitriona. 7 capítulos para tu visión, tu mentalidad y tus metas.
                </span>
              </div>
              <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                Ver programa completo
              </a>
            </div>
            <div style={{ display: "flex", gap: "18px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a href={"#"} aria-label="Ver presentación del programa Desarrollo personal" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", outline: "2px solid #F8CCD7", outlineOffset: "-2px" }}>
                <img src={medio("de08a4542dc0704cfeb3a41dffaa681a")} alt="Anfitriona de Udreamms" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 55%, rgba(20,8,11,0.85) 78%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  4 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "50%", top: "62%", transform: "translate(-50%, -50%)", width: "64px", height: "64px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px", marginLeft: "3px" }} fill="#4A111D">
                    <path d="M7 5v14l12-7z" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    DESARROLLO PERSONAL · PRESENTACIÓN
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Qué vas a lograr en este programa
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val, tu anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Crea tu libro de vida" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("0efb04a00c2e12347d719606492f9431")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  42 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    DESARROLLO PERSONAL · CAPÍTULO 1
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Crea tu libro de vida
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Ser, hacer, tener" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("04a4caaeca39ab6566a739464e29d8bf")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  35 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    DESARROLLO PERSONAL · CAPÍTULO 2
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Ser, hacer, tener
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Mentalidad renovada" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("7ca946fe33941b6c81e1a585e10d57bf")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  38 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    DESARROLLO PERSONAL · CAPÍTULO 3
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Mentalidad renovada
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Desafiando las adversidades" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("0dc2ffed110147ee1fe921d124ca2855")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  36 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    DESARROLLO PERSONAL · CAPÍTULO 4
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Desafiando las adversidades
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Cuida tu mente" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("cd468bfaa8412291ea42cdcef9e2e121")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  34 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    DESARROLLO PERSONAL · CAPÍTULO 5
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Cuida tu mente
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Rompe las reglas que te limitan" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("0753c36d4ec0143330187d467e4726d2")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  40 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    DESARROLLO PERSONAL · CAPÍTULO 6
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Rompe las reglas que te limitan
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Metas que de verdad te importan" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("c5e1d4dd51c3f1cbedb3c7058ec103bf")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  37 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    DESARROLLO PERSONAL · CAPÍTULO 7
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Metas que de verdad te importan
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "10px 24px", padding: "0 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "760px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                  MASTERCLASS
                </span>
                <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500", color: "#FBF6F4" }}>
                  Fuentes de ingreso
                </h2>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                  Genera ingresos sin necesitar una habilidad: con tu auto, tu tiempo o lo que ya tienes.
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                  Para quien tiene permiso de trabajo o residencia.
                </span>
              </div>
              <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                Ver programa completo
              </a>
            </div>
            <div style={{ display: "flex", gap: "18px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a href={"#"} aria-label="Ver presentación del programa Fuentes de ingreso" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", outline: "2px solid #F8CCD7", outlineOffset: "-2px" }}>
                <img src={medio("de08a4542dc0704cfeb3a41dffaa681a")} alt="Anfitriona de Udreamms" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 55%, rgba(20,8,11,0.85) 78%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  4 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "50%", top: "62%", transform: "translate(-50%, -50%)", width: "64px", height: "64px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px", marginLeft: "3px" }} fill="#4A111D">
                    <path d="M7 5v14l12-7z" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    FUENTES DE INGRESO · PRESENTACIÓN
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Qué vas a lograr en este programa
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val, tu anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Day trading: cómo funciona y cuáles son sus riesgos" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("cec37751bc3a9426774afe96bf98b9cc")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  46 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    FUENTES DE INGRESO · CAPÍTULO 1
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Day trading: cómo funciona y cuáles son sus riesgos
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Gana dinero participando en estudios clínicos (ICON)" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("b38b5221f82cd2c276e43d08756a213c")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  24 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    FUENTES DE INGRESO · CAPÍTULO 2
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Gana dinero participando en estudios clínicos (ICON)
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Donar plasma: un ingreso extra cada semana" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("fb61ecea3fd17964f5e136fa2f46b037")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  21 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    FUENTES DE INGRESO · CAPÍTULO 3
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Donar plasma: un ingreso extra cada semana
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Renta tu auto con Turo" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("a5975b4f3685cd43ad5a1298d02eedf5")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  38 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "12px", top: "44px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#99182A", color: "#FBF6F4", borderRadius: "6px", padding: "4px 8px" }}>
                  NUEVO
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    FUENTES DE INGRESO · CAPÍTULO 4
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Renta tu auto con Turo
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Entrega paquetes con Amazon Flex" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("9dca108f29bb58c195317235fd84fce8")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  27 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    FUENTES DE INGRESO · CAPÍTULO 5
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Entrega paquetes con Amazon Flex
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Gana con DoorDash en tus horarios" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("f9ce427e6679eb87609a691ff0a2be7c")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  26 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    FUENTES DE INGRESO · CAPÍTULO 6
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Gana con DoorDash en tus horarios
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Reventa: los secretos para comprar barato y revender" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("0357b8c333815706dc2852621124c40d")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  44 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "12px", top: "44px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#99182A", color: "#FBF6F4", borderRadius: "6px", padding: "4px 8px" }}>
                  NUEVO
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    FUENTES DE INGRESO · CAPÍTULO 7
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Reventa: los secretos para comprar barato y revender
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "10px 24px", padding: "0 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "760px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                  MASTERCLASS
                </span>
                <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500", color: "#FBF6F4" }}>
                  Habilidades online que generan cash flow (flujo de dinero constante)
                </h2>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                  Aprende una habilidad y ofrécela como servicio.
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                  Claude, Meta Ads, embudos de venta y contenido para empresas. Para cuando tu estatus migratorio lo permita.
                </span>
              </div>
              <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                Ver programa completo
              </a>
            </div>
            <div style={{ display: "flex", gap: "18px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a href={"#"} aria-label="Ver presentación del programa Habilidades online" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", outline: "2px solid #F8CCD7", outlineOffset: "-2px" }}>
                <img src={medio("de08a4542dc0704cfeb3a41dffaa681a")} alt="Anfitriona de Udreamms" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 55%, rgba(20,8,11,0.85) 78%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  4 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "50%", top: "62%", transform: "translate(-50%, -50%)", width: "64px", height: "64px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px", marginLeft: "3px" }} fill="#4A111D">
                    <path d="M7 5v14l12-7z" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    HABILIDADES ONLINE · PRESENTACIÓN
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Qué vas a lograr en este programa
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val, tu anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Claude: la inteligencia artificial que usarás en todo" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("95da81caaea4f7e0b042c2a040a623dd")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  45 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    HABILIDADES ONLINE · CAPÍTULO 1
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Claude: la inteligencia artificial que usarás en todo
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Meta Ads: anuncios en Facebook e Instagram" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("54ff471216848d4ce82d07b71ddc5cfd")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  55 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    HABILIDADES ONLINE · CAPÍTULO 2
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Meta Ads: anuncios en Facebook e Instagram
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Creado por un especialista certificado por Meta
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Creación de embudos de venta y páginas web" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("531f52b06b99d8bb03119f73c9b281d3")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  52 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    HABILIDADES ONLINE · CAPÍTULO 3
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Creación de embudos de venta y páginas web
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Creación de contenido para empresas" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("aa83ccb6b1214cac874cb56028e770fe")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  48 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    HABILIDADES ONLINE · CAPÍTULO 4
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Creación de contenido para empresas
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona
                  </span>
                </span>
              </a>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "10px 24px", padding: "0 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "760px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                  MASTERCLASS
                </span>
                <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500", color: "#FBF6F4" }}>
                  La ruta para crear un negocio de $0 a $1K en Estados Unidos
                </h2>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                  Crea tu propio negocio online.
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                  Aprende los 3 modelos, elige uno y ármalo capítulo a capítulo: cada uno termina con una tarea. Para cuando tu estatus migratorio lo permita.
                </span>
              </div>
              <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                Ver programa completo
              </a>
            </div>
            <div style={{ display: "flex", gap: "18px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a href={"#"} aria-label="Ver presentación del programa Negocios y herramientas" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", outline: "2px solid #F8CCD7", outlineOffset: "-2px" }}>
                <img src={medio("de08a4542dc0704cfeb3a41dffaa681a")} alt="Anfitriona de Udreamms" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 55%, rgba(20,8,11,0.85) 78%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  4 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "50%", top: "62%", transform: "translate(-50%, -50%)", width: "64px", height: "64px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px", marginLeft: "3px" }} fill="#4A111D">
                    <path d="M7 5v14l12-7z" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    NEGOCIOS Y HERRAMIENTAS · PRESENTACIÓN
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Qué vas a lograr en este programa
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val, tu anfitriona
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: La mentalidad para tener un negocio en Estados Unidos" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("3585ce53ccd3983c86de355a82fc7320")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  52 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    NEGOCIOS Y HERRAMIENTAS · CAPÍTULO 0
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    La mentalidad para tener un negocio en Estados Unidos
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona · Incluye tarea
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: La mejor forma de comenzar: servicio vs. producto físico vs. productor" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("aa2a12bd8eac678589484ee67778f1e1")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  58 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    NEGOCIOS Y HERRAMIENTAS · CAPÍTULO 1
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    La mejor forma de comenzar: servicio vs. producto físico vs. productor
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona · Incluye tarea
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Servicio: cómo apalancarte de otras empresas" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("529af6bb607426ca9fadebeb6e6a6fe7")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  64 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    NEGOCIOS Y HERRAMIENTAS · CAPÍTULO 2
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Servicio: cómo apalancarte de otras empresas
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona · Incluye tarea
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Producto físico: e-commerce con productos que no son tuyos" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("f70256b1d237e023c11fa167453bd699")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  61 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    NEGOCIOS Y HERRAMIENTAS · CAPÍTULO 3
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Producto físico: e-commerce con productos que no son tuyos
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona · Incluye tarea
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Productor: crea tu propia marca" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("322c1d5ebeb2eccd2832aa77859e89ae")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  59 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    NEGOCIOS Y HERRAMIENTAS · CAPÍTULO 4
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Productor: crea tu propia marca
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona · Incluye tarea
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Cómo se crea un negocio en EE. UU." style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("32c73847e0df1ede14defdb57e43afd5")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  55 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    NEGOCIOS Y HERRAMIENTAS · CAPÍTULO 5
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Cómo se crea un negocio en EE. UU.
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona · Incluye tarea
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Cómo abrir la cuenta del banco de tu negocio" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("6f05e048dece71e8115d1511eb3d18f9")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  42 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    NEGOCIOS Y HERRAMIENTAS · CAPÍTULO 6
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Cómo abrir la cuenta del banco de tu negocio
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona · Incluye tarea
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Tus primeros pasos: tu primer cliente y tu primera venta" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("4914f31619f2afa6befc9863390118b8")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  66 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    NEGOCIOS Y HERRAMIENTAS · CAPÍTULO 7
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Tus primeros pasos: tu primer cliente y tu primera venta
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona · Incluye tarea
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Escala tu negocio hasta $1K al mes" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("8b13b0c60c9a5fedec5f7702e332fb37")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  68 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    NEGOCIOS Y HERRAMIENTAS · CAPÍTULO 8
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Escala tu negocio hasta $1K al mes
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Val · Anfitriona · Incluye tarea
                  </span>
                </span>
              </a>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "10px 24px", padding: "0 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "760px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                  MASTERCLASS
                </span>
                <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500", color: "#FBF6F4" }}>
                  Bancos
                </h2>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                  Entiende cómo funciona el sistema bancario y decide dónde poner tu dinero.
                </span>
              </div>
              <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                Ver programa completo
              </a>
            </div>
            {v.showBancos && (<>
              <div style={{ padding: "0 48px 18px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "Inter, Helvetica, sans-serif" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    BANCOS · PRESENTACIÓN
                  </span>
                  <button type="button" onClick={v.closeBancos} style={{ background: "rgba(251,246,244,0.1)", color: "#FBF6F4", border: "1px solid rgba(248,204,215,0.5)", borderRadius: "999px", padding: "6px 14px", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                    Cerrar ✕
                  </button>
                </div>
                <VideoProtegido id="34a3143b9cc3a8f51d61e6f805802091" poster={medio("157e48d558074ac1b83c0e5460989a89")} controls autoPlay playsInline preload="metadata" aria-label="Presentación del programa Bancos" style={{ display: "block", width: "100%", maxWidth: "960px", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "20px", background: "#14080B", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
              </div>
            </>)}
            {v.showB11 && (<>
              <div style={{ padding: "0 48px 18px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "Inter, Helvetica, sans-serif" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    BANCOS · CAPÍTULO 1 · TIPOS DE INSTITUCIONES FINANCIERAS
                  </span>
                  <button type="button" onClick={v.closeB11} style={{ background: "rgba(251,246,244,0.1)", color: "#FBF6F4", border: "1px solid rgba(248,204,215,0.5)", borderRadius: "999px", padding: "6px 14px", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                    Cerrar ✕
                  </button>
                </div>
                {v.p1On && (<>
                  <VideoProtegido id="4e380bec7330ce7f9916947dab17e8c7" poster={medio("573d82e04bc60df5f7278334fdee5359")} controls autoPlay playsInline preload="metadata" aria-label="Bancos, capítulo 1.1" style={{ display: "block", width: "100%", maxWidth: "960px", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "20px", background: "#14080B", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
                </>)}
                {v.p2On && (<>
                  <VideoProtegido id="05ca84572814eefd8019e985b7b3ff54" poster={medio("6e07ca67db45c1b0be7ff4506328bf56")} controls autoPlay playsInline preload="metadata" aria-label="Bancos, capítulo 1.2" style={{ display: "block", width: "100%", maxWidth: "960px", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "20px", background: "#14080B", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
                </>)}
                {v.p3On && (<>
                  <VideoProtegido id="fa2aa655fc8685c5653e8bd9143dc054" poster={medio("4e985f9d654d9749cca394c550a41b7c")} controls autoPlay playsInline preload="metadata" aria-label="Bancos, capítulo 1.3" style={{ display: "block", width: "100%", maxWidth: "960px", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "20px", background: "#14080B", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
                </>)}
                {v.p4On && (<>
                  <VideoProtegido id="8494aa8656fef100ce994a54b59b6337" poster={medio("d817c0a4d57907ecaca3765a0f40667b")} controls autoPlay playsInline preload="metadata" aria-label="Bancos, capítulo 1.4" style={{ display: "block", width: "100%", maxWidth: "960px", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "20px", background: "#14080B", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
                </>)}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "960px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", color: "#E9CFD3" }}>
                    Este capítulo tiene 4 partes
                  </span>
                  {v.p1On && (<>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: "12px", background: "rgba(248,204,215,0.16)", border: "1px solid #F8CCD7", fontFamily: "Inter, Helvetica, sans-serif", cursor: "default" }}>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "700", color: "#4A111D", background: "#F8CCD7", borderRadius: "6px", padding: "3px 7px" }}>
                        1.1
                      </span>
                      <span style={{ flex: "1", fontSize: "14px", fontWeight: "600", color: "#FBF6F4" }}>
                        Introducción
                      </span>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "600", color: "#F8CCD7" }}>
                        Viendo ahora · 1:43
                      </span>
                    </div>
                  </>)}
                  {v.p1Off && (<>
                    <button type="button" onClick={v.playP1} style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: "12px", background: "rgba(251,246,244,0.05)", border: "1px solid rgba(251,246,244,0.14)", fontFamily: "Inter, Helvetica, sans-serif", cursor: "pointer" }}>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "700", color: "#4A111D", background: "#F8CCD7", borderRadius: "6px", padding: "3px 7px" }}>
                        1.1
                      </span>
                      <span style={{ flex: "1", fontSize: "14px", fontWeight: "600", color: "#FBF6F4" }}>
                        Introducción
                      </span>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "600", color: "#F8CCD7" }}>
                        1:43
                      </span>
                    </button>
                  </>)}
                  {v.p2On && (<>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: "12px", background: "rgba(248,204,215,0.16)", border: "1px solid #F8CCD7", fontFamily: "Inter, Helvetica, sans-serif", cursor: "default" }}>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "700", color: "#4A111D", background: "#F8CCD7", borderRadius: "6px", padding: "3px 7px" }}>
                        1.2
                      </span>
                      <span style={{ flex: "1", fontSize: "14px", fontWeight: "600", color: "#FBF6F4" }}>
                        Los tipos de instituciones financieras
                      </span>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "600", color: "#F8CCD7" }}>
                        Viendo ahora · 4:06
                      </span>
                    </div>
                  </>)}
                  {v.p2Off && (<>
                    <button type="button" onClick={v.playP2} style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: "12px", background: "rgba(251,246,244,0.05)", border: "1px solid rgba(251,246,244,0.14)", fontFamily: "Inter, Helvetica, sans-serif", cursor: "pointer" }}>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "700", color: "#4A111D", background: "#F8CCD7", borderRadius: "6px", padding: "3px 7px" }}>
                        1.2
                      </span>
                      <span style={{ flex: "1", fontSize: "14px", fontWeight: "600", color: "#FBF6F4" }}>
                        Los tipos de instituciones financieras
                      </span>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "600", color: "#F8CCD7" }}>
                        4:06
                      </span>
                    </button>
                  </>)}
                  {v.p3On && (<>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: "12px", background: "rgba(248,204,215,0.16)", border: "1px solid #F8CCD7", fontFamily: "Inter, Helvetica, sans-serif", cursor: "default" }}>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "700", color: "#4A111D", background: "#F8CCD7", borderRadius: "6px", padding: "3px 7px" }}>
                        1.3
                      </span>
                      <span style={{ flex: "1", fontSize: "14px", fontWeight: "600", color: "#FBF6F4" }}>
                        Cómo se protege tu dinero
                      </span>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "600", color: "#F8CCD7" }}>
                        Viendo ahora · 4:02
                      </span>
                    </div>
                  </>)}
                  {v.p3Off && (<>
                    <button type="button" onClick={v.playP3} style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: "12px", background: "rgba(251,246,244,0.05)", border: "1px solid rgba(251,246,244,0.14)", fontFamily: "Inter, Helvetica, sans-serif", cursor: "pointer" }}>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "700", color: "#4A111D", background: "#F8CCD7", borderRadius: "6px", padding: "3px 7px" }}>
                        1.3
                      </span>
                      <span style={{ flex: "1", fontSize: "14px", fontWeight: "600", color: "#FBF6F4" }}>
                        Cómo se protege tu dinero
                      </span>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "600", color: "#F8CCD7" }}>
                        4:02
                      </span>
                    </button>
                  </>)}
                  {v.p4On && (<>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: "12px", background: "rgba(248,204,215,0.16)", border: "1px solid #F8CCD7", fontFamily: "Inter, Helvetica, sans-serif", cursor: "default" }}>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "700", color: "#4A111D", background: "#F8CCD7", borderRadius: "6px", padding: "3px 7px" }}>
                        1.4
                      </span>
                      <span style={{ flex: "1", fontSize: "14px", fontWeight: "600", color: "#FBF6F4" }}>
                        Cómo elegir tu institución financiera
                      </span>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "600", color: "#F8CCD7" }}>
                        Viendo ahora · 3:34
                      </span>
                    </div>
                  </>)}
                  {v.p4Off && (<>
                    <button type="button" onClick={v.playP4} style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", textAlign: "left", padding: "10px 14px", borderRadius: "12px", background: "rgba(251,246,244,0.05)", border: "1px solid rgba(251,246,244,0.14)", fontFamily: "Inter, Helvetica, sans-serif", cursor: "pointer" }}>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "700", color: "#4A111D", background: "#F8CCD7", borderRadius: "6px", padding: "3px 7px" }}>
                        1.4
                      </span>
                      <span style={{ flex: "1", fontSize: "14px", fontWeight: "600", color: "#FBF6F4" }}>
                        Cómo elegir tu institución financiera
                      </span>
                      <span style={{ flex: "none", fontSize: "12px", fontWeight: "600", color: "#F8CCD7" }}>
                        3:34
                      </span>
                    </button>
                  </>)}
                </div>
              </div>
            </>)}
            <div style={{ display: "flex", gap: "18px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a role="button" tabIndex={0} onClick={v.openBancos} aria-label="Ver presentación del programa Bancos" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", outline: "2px solid #F8CCD7", outlineOffset: "-2px", cursor: "pointer" }}>
                <img src={medio("3550de3b2b63278934773881c490c9c7")} alt="Rus, experto en finanzas personales" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 55%, rgba(20,8,11,0.85) 78%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  1:43
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "50%", top: "62%", transform: "translate(-50%, -50%)", width: "64px", height: "64px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px", marginLeft: "3px" }} fill="#4A111D">
                    <path d="M7 5v14l12-7z" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    BANCOS · PRESENTACIÓN
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Qué vas a lograr en este programa
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus, tu anfitrión
                  </span>
                </span>
              </a>
              <a role="button" tabIndex={0} onClick={v.openB11} aria-label="Ver capítulo 1: Tipos de instituciones financieras" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", cursor: "pointer", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("d8c3ef95ec39c25cd41142120c6585c3")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  4 partes
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "56px", height: "56px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "22px", height: "22px", marginLeft: "3px" }} fill="#4A111D">
                    <path d="M7 5v14l12-7z" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    BANCOS · CAPÍTULO 1
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Tipos de instituciones financieras
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Entiende los productos bancarios simples" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("bc7e2bb000200f12b005727a211262dd")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  45 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    BANCOS · CAPÍTULO 2
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Entiende los productos bancarios simples
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Productos bancarios avanzados" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("1d8c0b707de55039ab5e43f4f282dd20")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  42 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    BANCOS · CAPÍTULO 3
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Productos bancarios avanzados
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Instituciones financieras vs. sin instituciones financieras" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("b071cc13f9d280b02cf6592efb3fe5ca")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  36 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    BANCOS · CAPÍTULO 4
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Instituciones financieras vs. sin instituciones financieras
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Instituciones recomendadas" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("35634572452e100a5886354c98ff0cd7")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  31 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    BANCOS · CAPÍTULO 5
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Instituciones recomendadas
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "10px 24px", padding: "0 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "760px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                  MASTERCLASS
                </span>
                <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500", color: "#FBF6F4" }}>
                  Crédito
                </h2>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                  Construye y cuida un puntaje de crédito que te abra puertas.
                </span>
              </div>
              {rutaVisible("/portal/siguiente-nivel/credito") && (
                <a href={"/portal/siguiente-nivel/credito"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                  Ver programa completo
                </a>
              )}
            </div>
            <div style={{ display: "flex", gap: "18px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a href={"#"} aria-label="Ver presentación del programa Crédito" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", outline: "2px solid #F8CCD7", outlineOffset: "-2px" }}>
                <img src={medio("3550de3b2b63278934773881c490c9c7")} alt="Rus, anfitrión de Udreamms" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.7)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 55%, rgba(20,8,11,0.85) 78%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  4 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "50%", top: "62%", transform: "translate(-50%, -50%)", width: "64px", height: "64px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px", marginLeft: "3px" }} fill="#4A111D">
                    <path d="M7 5v14l12-7z" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    CRÉDITO · PRESENTACIÓN
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Qué vas a lograr en este programa
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus, tu anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: ¿Qué es el crédito?" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("065be1ae024b8fc7393f3100a372a9b7")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  34 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    CRÉDITO · CAPÍTULO 1
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    ¿Qué es el crédito?
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: La importancia de tener un buen crédito en USA (te califica como persona)" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("95091bba628d3f8d3859184388e8910e")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  41 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    CRÉDITO · CAPÍTULO 2
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    La importancia de tener un buen crédito en USA (te califica como persona)
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: ¿Para qué sirve el crédito?" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("32cc87a64b295bb0b93f9eeb675db467")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  33 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    CRÉDITO · CAPÍTULO 3
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    ¿Para qué sirve el crédito?
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Cómo se calcula tu puntaje" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("b2ef00b05e5c051fa8456aef68982518")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  44 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    CRÉDITO · CAPÍTULO 4
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Cómo se calcula tu puntaje
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Estrategias para usarlo a tu favor" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("0b174a51df74d405bf154290fce2b384")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  52 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    CRÉDITO · CAPÍTULO 5
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Estrategias para usarlo a tu favor
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Hábitos para un puntaje crediticio sano" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("ddc34b5b44d9b398c70b7345ec755d1c")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  37 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    CRÉDITO · CAPÍTULO 6
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Hábitos para un puntaje crediticio sano
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "10px 24px", padding: "0 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "760px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                  MASTERCLASS
                </span>
                <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500", color: "#FBF6F4" }}>
                  Impuestos
                </h2>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                  Entiende tus impuestos y prepara tu primera declaración sin miedo.
                </span>
              </div>
              <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                Ver programa completo
              </a>
            </div>
            <div style={{ display: "flex", gap: "18px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a href={"#"} aria-label="Ver presentación del programa Impuestos" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", outline: "2px solid #F8CCD7", outlineOffset: "-2px" }}>
                <img src={medio("3550de3b2b63278934773881c490c9c7")} alt="Rus, anfitrión de Udreamms" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.7)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 55%, rgba(20,8,11,0.85) 78%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  4 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "50%", top: "62%", transform: "translate(-50%, -50%)", width: "64px", height: "64px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px", marginLeft: "3px" }} fill="#4A111D">
                    <path d="M7 5v14l12-7z" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    IMPUESTOS · PRESENTACIÓN
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Qué vas a lograr en este programa
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus, tu anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Identificación fiscal: ITIN, SSN y EIN" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("1359e0879a7dd50f7b1ff84b21ba4586")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  39 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    IMPUESTOS · CAPÍTULO 1
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Identificación fiscal: ITIN, SSN y EIN
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Tipos de ingresos y cómo pagan impuestos" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("d3085e0bf79c733ea0a76d37432f3112")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  42 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    IMPUESTOS · CAPÍTULO 2
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Tipos de ingresos y cómo pagan impuestos
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Formularios y documentos clave" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("e8afe5b82efc1faf6f1d59cd6cc65e6d")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  51 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    IMPUESTOS · CAPÍTULO 3
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Formularios y documentos clave
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Deducciones y créditos fiscales" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("c19a59b0e78c42690938f6fe0655bfbd")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  47 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    IMPUESTOS · CAPÍTULO 4
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Deducciones y créditos fiscales
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Calendario fiscal y tu primera declaración anual" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("895b8f6c5d0dd8aaeb8c0e705b18225c")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  44 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    IMPUESTOS · CAPÍTULO 5
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Calendario fiscal y tu primera declaración anual
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "10px 24px", padding: "0 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "760px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                  MASTERCLASS
                </span>
                <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500", color: "#FBF6F4" }}>
                  Inversiones
                </h2>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#E9CFD3" }}>
                  Da tus primeros pasos en la bolsa y arma tu propio portafolio.
                </span>
              </div>
              <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px" }}>
                Ver programa completo
              </a>
            </div>
            <div style={{ display: "flex", gap: "18px", overflowX: "auto", padding: "4px 48px 14px" }}>
              <a href={"#"} aria-label="Ver presentación del programa Inversiones" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", outline: "2px solid #F8CCD7", outlineOffset: "-2px" }}>
                <img src={medio("3550de3b2b63278934773881c490c9c7")} alt="Rus, anfitrión de Udreamms" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.7)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0) 55%, rgba(20,8,11,0.85) 78%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  4 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "50%", top: "62%", transform: "translate(-50%, -50%)", width: "64px", height: "64px", borderRadius: "50%", background: "#F8CCD7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px", marginLeft: "3px" }} fill="#4A111D">
                    <path d="M7 5v14l12-7z" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    INVERSIONES · PRESENTACIÓN
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Qué vas a lograr en este programa
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus, tu anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: La importancia de invertir" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("0f45e3662961732a764bfa3e4729477f")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  35 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#F8CCD7", color: "#4A111D", borderRadius: "6px", padding: "4px 8px" }}>
                  GRATIS
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    INVERSIONES · CAPÍTULO 1
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    La importancia de invertir
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Dónde invertir y cómo elegir un bróker (Robinhood)" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("055e965079eb1a52e71e3e38100df6da")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  48 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    INVERSIONES · CAPÍTULO 2
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Dónde invertir y cómo elegir un bróker (Robinhood)
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Qué son los mercados financieros" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("c39a471e13a2f488c4fe9d1cf4a4b03c")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  43 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    INVERSIONES · CAPÍTULO 3
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Qué son los mercados financieros
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Tipos de activos" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("c11c6fa4d17d84ef5139b01c0e3ed3c1")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  46 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    INVERSIONES · CAPÍTULO 4
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Tipos de activos
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
              <a href={"#"} aria-label="Ver masterclass: Estrategias: diversificar y armar portafolios" style={{ flex: "0 0 236px", position: "relative", aspectRatio: "3 / 4.3", borderRadius: "16px", overflow: "hidden", display: "block", color: "#FBF6F4", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
                <img src={medio("57cc07affd503a5f285bd31966a5fc2b")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.85)" }} />
                <span style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(20,8,11,0.05) 25%, rgba(20,8,11,0.65) 55%, rgba(20,8,11,0.97) 100%)" }}></span>
                <span style={{ position: "absolute", right: "12px", top: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", background: "rgba(20,8,11,0.6)", borderRadius: "6px", padding: "3px 8px" }}>
                  55 min
                </span>
                <span style={{ position: "absolute", left: "12px", top: "12px", width: "26px", height: "26px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px" }} fill="none" stroke="#FBF6F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "12px", top: "44px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", background: "#99182A", color: "#FBF6F4", borderRadius: "6px", padding: "4px 8px" }}>
                  NUEVO
                </span>
                <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#F8CCD7" }}>
                    INVERSIONES · CAPÍTULO 5
                  </span>
                  <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.22" }}>
                    Estrategias: diversificar y armar portafolios
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    Con Rus · Anfitrión
                  </span>
                </span>
              </a>
            </div>
          </section>
          <p style={{ margin: "0 48px", paddingTop: "20px", borderTop: "1px solid rgba(251,246,244,0.12)", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", lineHeight: "1.5", color: "#C79AA2", maxWidth: "760px" }}>
            Contenido educativo, no es asesoría financiera ni legal. Cada masterclass incluye las herramientas que recomendamos; algunos enlaces son de afiliado y Udreamms puede recibir una comisión, sin costo extra para ti.
          </p>
        </main>
      </div>
    </div>
  );
}
