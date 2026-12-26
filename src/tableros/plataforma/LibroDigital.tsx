"use client";

import VideoProtegido from "@/ui2027/portal/VideoProtegido";
import DescargarLibro from "@/ui2027/portal/DescargarLibro";
import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { medio } from "@/config/medios";
import { rutaVisible } from "@/config/interruptores";
import "./LibroDigital.css";

export default function LibroDigital() {
  return (
    <div className="dc-LibroDigital">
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
            <a href={"/portal/libro"} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "12px", background: "#4A111D", color: "#FBF6F4" }}>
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
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "20px", height: "20px", flex: "none" }} fill="none" stroke="#F8CCD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <main style={{ flex: "999 1 640px", minWidth: "0", padding: "40px 48px 64px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "32px", maxWidth: "1240px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px", maxWidth: "760px", width: "100%", margin: "0 auto" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.16em", color: "#99182A" }}>
                MI LIBRO DIGITAL
              </span>
              <h1 style={{ margin: "0", fontSize: "40px", fontWeight: "500", lineHeight: "1.08" }}>
                {"Cómo obtener tu visa de estudiante "}
                <em style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: "500", color: "#99182A" }}>
                  en 30 días
                </em>
              </h1>
              <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", lineHeight: "1.55", color: "#5A4448" }}>
                Léelo aquí, página por página. En los pasos clave, Uli te lo explica en video.
              </p>
            </div>
            {" "}
            <span style={{ display: "inline-flex", flexWrap: "wrap", gap: "10px" }}>
            <DescargarLibro style={{ display: "inline-flex", alignItems: "center", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", fontWeight: "600", color: "#FBF6F4", background: "#4A111D", borderRadius: "999px", padding: "14px 22px" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              Descargar PDF
            </DescargarLibro>
            <DescargarLibro archivo="plan" style={{ display: "inline-flex", alignItems: "center", gap: "10px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "16px", fontWeight: "600", color: "#4A111D", background: "transparent", boxShadow: "inset 0 0 0 1.5px #4A111D", borderRadius: "999px", padding: "14px 22px" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              Descargar plan de 30 días
            </DescargarLibro>
            </span>
            {" "}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "28px", maxWidth: "760px", width: "100%", margin: "0 auto" }}>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("b3e429b2928a6613f501dcc29819ba7a")} alt="Página 1 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                1 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("8fe9b4e208620a91d5a4cc6599cbdb0e")} alt="Página 2 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                2 / 29
              </figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", background: "#4A111D", color: "#FBF6F4", borderRadius: "24px", padding: "22px" }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7" }}>
                    VIDEO DE ULI
                  </span>
                  <span style={{ fontSize: "24px", fontWeight: "500", lineHeight: "1.15" }}>
                    Bienvenida
                  </span>
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                  Página 2
                </span>
              </div>
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "16px", overflow: "hidden", background: "#4A111D" }}>
                <video src={medio("cd067dac0e24247fb004a70831a4407b")} poster={medio("936d5bd7ad33af5bd975b1cb1427e8f5")} controls playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#4A111D" }} />
              </div>
            </div>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("4f335beb8f6db0bb357312d21d3cfcc2")} alt="Página 3 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                3 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("58bcdf6a083dfad9cfe2958345157d25")} alt="Página 4 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                4 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("7b325b790feb35026d7047139aac9392")} alt="Página 5 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                5 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("7181952270d9ef2bec82e207c2515aa1")} alt="Página 6 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                6 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("88f0f83b2a6f4e7becbc1f8b5a2334d7")} alt="Página 7 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                7 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("1f9cbd475c75289c37bd0b0baaa1832b")} alt="Página 8 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                8 / 29
              </figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", background: "#4A111D", color: "#FBF6F4", borderRadius: "24px", padding: "22px" }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7" }}>
                    VIDEO DE ULI
                  </span>
                  <span style={{ fontSize: "24px", fontWeight: "500", lineHeight: "1.15" }}>
                    Tu estado de cuenta
                  </span>
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                  Página 8
                </span>
              </div>
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "16px", overflow: "hidden", background: "#4A111D" }}>
                <video src={medio("a565b4465dce7f5cbaf62022d12ddff6")} poster={medio("a9ae678769eaaf47f0be8c918653d808")} controls playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#4A111D" }} />
              </div>
            </div>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("3e1e66d14f1ab8af714e9df9d16ca537")} alt="Página 9 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                9 / 29
              </figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#F6E6E3", borderRadius: "24px", padding: "20px" }}>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                  TU PORTAL UDREAMMS
                </span>
                <span style={{ fontSize: "22px", fontWeight: "500", lineHeight: "1.15" }}>
                  {"Así se ve "}
                  <em style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: "500" }}>
                    tu portal
                  </em>
                </span>
              </span>
              {" "}
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "16px", overflow: "hidden", background: "#4A111D" }}>
                <VideoProtegido id="38abb6a52ad7b5a92610f4131b770d25" poster={medio("0237e2f35e01d88cfd11ed05c46bbeb0")} autoPlay muted loop playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("98c107b8a9d072a7a25fec6a6a89e96c")} alt="Página 10 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                10 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("ac911e034223101321203fde06887d7c")} alt="Página 11 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                11 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("a08fb35713eeb46e0e949bea09ac1781")} alt="Página 12 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                12 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("47f4615079c337dcde37752d9edd2209")} alt="Página 13 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                13 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("22761834471f7d8cf3f0b1c5fb20405b")} alt="Página 14 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                14 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("7639246b9c96b4ef4751a8ac1fd761ba")} alt="Página 15 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                15 / 29
              </figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#F6E6E3", borderRadius: "24px", padding: "20px" }}>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                  TU PORTAL UDREAMMS
                </span>
                <span style={{ fontSize: "22px", fontWeight: "500", lineHeight: "1.15" }}>
                  {"Así se ve "}
                  <em style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: "500" }}>
                    tu portal
                  </em>
                </span>
              </span>
              {" "}
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "16px", overflow: "hidden", background: "#4A111D" }}>
                <VideoProtegido id="38abb6a52ad7b5a92610f4131b770d25" poster={medio("0237e2f35e01d88cfd11ed05c46bbeb0")} autoPlay muted loop playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("468096fdc85b90b8796e24934f1ea3ac")} alt="Página 16 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                16 / 29
              </figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", background: "#4A111D", color: "#FBF6F4", borderRadius: "24px", padding: "22px" }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7" }}>
                    VIDEO DE ULI
                  </span>
                  <span style={{ fontSize: "24px", fontWeight: "500", lineHeight: "1.15" }}>
                    Tu DS-160
                  </span>
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                  Página 16
                </span>
              </div>
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "16px", overflow: "hidden", background: "#4A111D" }}>
                <video src={medio("ec82821c3c11aa51abd93cba3f7c9a01")} poster={medio("1b4105e99d9eae3d2487fae47bf684be")} controls playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#4A111D" }} />
              </div>
            </div>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("38b7a8e11d23db3f2eed83bfc9f08de4")} alt="Página 17 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                17 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("e73ade6c636e9a944bc42fd562cd5597")} alt="Página 18 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                18 / 29
              </figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#F6E6E3", borderRadius: "24px", padding: "20px" }}>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                  TU PORTAL UDREAMMS
                </span>
                <span style={{ fontSize: "22px", fontWeight: "500", lineHeight: "1.15" }}>
                  {"Así se ve "}
                  <em style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: "500" }}>
                    tu portal
                  </em>
                </span>
              </span>
              {" "}
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "16px", overflow: "hidden", background: "#4A111D" }}>
                <VideoProtegido id="38abb6a52ad7b5a92610f4131b770d25" poster={medio("0237e2f35e01d88cfd11ed05c46bbeb0")} autoPlay muted loop playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("eb1e61022f00272bc322d3bcdfe1279e")} alt="Página 19 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                19 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("83cdfa24dc8f7f97a06797f97effb0ee")} alt="Página 20 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                20 / 29
              </figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", background: "#4A111D", color: "#FBF6F4", borderRadius: "24px", padding: "22px" }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7" }}>
                    VIDEO DE ULI
                  </span>
                  <span style={{ fontSize: "24px", fontWeight: "500", lineHeight: "1.15" }}>
                    Practica tu entrevista
                  </span>
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                  Página 20
                </span>
              </div>
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "16px", overflow: "hidden", background: "#4A111D" }}>
                <video src={medio("34b45d093b2b3810c8892f09dffa14a7")} poster={medio("d9bdf09e4257c95079d4f45d6b6f629b")} controls playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#4A111D" }} />
              </div>
            </div>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("04f23f29cd71b37b0697aeb468ce4b24")} alt="Página 21 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                21 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("4fd6b9e31d6a2b4227bb004502d3d41d")} alt="Página 22 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                22 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("beee33d16b268bf3c61f1b359d93bb1b")} alt="Página 23 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                23 / 29
              </figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#F6E6E3", borderRadius: "24px", padding: "20px" }}>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#99182A" }}>
                  TU PORTAL UDREAMMS
                </span>
                <span style={{ fontSize: "22px", fontWeight: "500", lineHeight: "1.15" }}>
                  {"Así se ve "}
                  <em style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: "500" }}>
                    tu portal
                  </em>
                </span>
              </span>
              {" "}
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "16px", overflow: "hidden", background: "#4A111D" }}>
                <VideoProtegido id="38abb6a52ad7b5a92610f4131b770d25" poster={medio("0237e2f35e01d88cfd11ed05c46bbeb0")} autoPlay muted loop playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("56124872088d4c0d97f9a3be3ac25633")} alt="Página 24 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                24 / 29
              </figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", background: "#4A111D", color: "#FBF6F4", borderRadius: "24px", padding: "22px" }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7" }}>
                    VIDEO DE ULI
                  </span>
                  <span style={{ fontSize: "24px", fontWeight: "500", lineHeight: "1.15" }}>
                    Si te niegan la visa
                  </span>
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                  Página 24
                </span>
              </div>
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "16px", overflow: "hidden", background: "#4A111D" }}>
                <video src={medio("18b82b5d40a19b3b8af5af00d315d210")} poster={medio("8b7cd5d7246f5aa06e2b68eb7f8bc3dd")} controls playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#4A111D" }} />
              </div>
            </div>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("22b5c149cff327802fba804403e56a06")} alt="Página 25 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                25 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("09e9fc9442545520c41a559e014927e9")} alt="Página 26 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                26 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("5f34308a95573412492bdedc88e85861")} alt="Página 27 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                27 / 29
              </figcaption>
            </figure>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("8c149f36816bd5bd09dd0d8a3bb60f87")} alt="Página 28 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                28 / 29
              </figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", background: "#4A111D", color: "#FBF6F4", borderRadius: "24px", padding: "22px" }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", color: "#F8CCD7" }}>
                    VIDEO DE ULI
                  </span>
                  <span style={{ fontSize: "24px", fontWeight: "500", lineHeight: "1.15" }}>
                    Tus tres caminos
                  </span>
                </span>
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#E9CFD3" }}>
                  Página 28
                </span>
              </div>
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "16px", overflow: "hidden", background: "#4A111D" }}>
                <video src={medio("db0e71cd47d2c2be49ef39b3ef15c71b")} poster={medio("e61613b056b12684ae64f92105d9fed3")} controls playsInline preload="metadata" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", background: "#4A111D" }} />
              </div>
            </div>
            <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <img src={medio("a7eaeb8a918110ce8d2c33efd0b3c1b0")} alt="Página 29 del libro" loading="lazy" style={{ width: "100%", height: "auto", display: "block", borderRadius: "6px", boxShadow: "0 10px 30px rgba(42,20,24,0.12)", background: "#FFFFFF" }} />
              <figcaption style={{ alignSelf: "center", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#8A7276" }}>
                29 / 29
              </figcaption>
            </figure>
          </div>
        </main>
      </div>
    </div>
  );
}
