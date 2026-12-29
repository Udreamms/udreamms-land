"use client";

import { Nombre, Inicial } from "@/ui2027/portal/Sesion";
import { medio } from "@/config/medios";
import { rutaVisible } from "@/config/interruptores";
import "./ProgramaCredito.css";

export default function ProgramaCredito() {
  return (
    <div className="dc-ProgramaCredito">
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
        <main style={{ flex: "999 1 640px", minWidth: "0", background: "#14080B", color: "#FBF6F4", display: "flex", flexDirection: "column", gap: "36px", paddingBottom: "64px" }}>
          <section style={{ position: "relative", overflow: "hidden" }}>
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "radial-gradient(120% 140% at 85% 0%, #99182A 0%, #4A111D 38%, #2A1418 70%, #14080B 100%)" }}></span>
            {" "}
            <div style={{ position: "relative", padding: "36px 48px 44px", display: "flex", flexDirection: "column", gap: "18px", maxWidth: "760px" }}>
              {" "}
              {rutaVisible("/portal/siguiente-nivel") && (
                <a href={"/portal/siguiente-nivel"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "500", color: "#E9CFD3" }}>
                  ← Siguiente nivel
                </a>
              )}
              {" "}
              <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.22em", color: "#F8CCD7" }}>
                MASTERCLASS · CRÉDITO
              </span>
              {" "}
              <h1 style={{ margin: "0", fontSize: "46px", fontWeight: "500", lineHeight: "1.05" }}>
                {"Construye un "}
                <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                  crédito
                </em>
                {" que te abra puertas"}
              </h1>
              <p style={{ margin: "0", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "17px", lineHeight: "1.55", color: "#E9CFD3" }}>
                En Estados Unidos tu puntaje de crédito habla por ti: decide si te aprueban un apartamento, un auto o una tarjeta, y cuánto pagas por ellos. En este programa aprendes qué es, cómo se calcula y cómo usarlo a tu favor.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 22px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px" }}>
                <span>
                  <strong>
                    6
                  </strong>
                  {" clases"}
                </span>
                <span>
                  <strong>
                    4 h 01 min
                  </strong>
                  {" de contenido"}
                </span>
                <span>
                  <strong>
                    6
                  </strong>
                  {" materiales descargables"}
                </span>
                <span style={{ color: "#E9CFD3" }}>
                  Experto invitado · Asesor de crédito
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 20px", marginTop: "4px" }}>
                {" "}
                <a href={"#"} style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "16px", padding: "14px 26px", borderRadius: "999px" }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px", marginLeft: "2px" }} fill="#4A111D">
                    <path d="M6 3.5l15 8.5-15 8.5z" />
                  </svg>
                  Continuar clase 2
                </a>
                {" "}
                <span style={{ flex: "0 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ height: "5px", borderRadius: "5px", background: "rgba(251,246,244,0.15)", display: "block" }}>
                    <span style={{ display: "block", width: "17%", height: "5px", borderRadius: "5px", background: "#F8CCD7" }}></span>
                  </span>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "12px", color: "#E9CFD3" }}>
                    1 de 6 clases completadas
                  </span>
                </span>
                {" "}
              </div>
            </div>
          </section>
          <div style={{ padding: "0 48px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start" }}>
            <div style={{ flex: "999 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
              <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500" }}>
                  {"Lo que vas a "}
                  <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                    lograr
                  </em>
                </h2>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <li style={{ display: "flex", gap: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "7px" }}></span>
                    Entender qué es el crédito y por qué aquí lo necesitas para casi todo
                  </li>
                  <li style={{ display: "flex", gap: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "7px" }}></span>
                    Saber exactamente cómo se calcula tu puntaje
                  </li>
                  <li style={{ display: "flex", gap: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "7px" }}></span>
                    Una estrategia para usar el crédito a tu favor, sin endeudarte
                  </li>
                  <li style={{ display: "flex", gap: "12px", fontFamily: "Inter, Helvetica, sans-serif", fontSize: "15px", lineHeight: "1.45", color: "#E9CFD3" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F8CCD7", flex: "none", marginTop: "7px" }}></span>
                    Hábitos simples para mantener tu puntaje sano mes a mes
                  </li>
                </ul>
              </section>
              <section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
                  <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "500" }}>
                    {"Contenido del "}
                    <em style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "500", fontSize: "1.12em", color: "#F8CCD7" }}>
                      programa
                    </em>
                  </h2>
                  <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", color: "#C79AA2" }}>
                    6 clases · 4 h 01 min
                  </span>
                </div>
                <div style={{ border: "1px solid rgba(251,246,244,0.12)", borderRadius: "20px", overflow: "hidden" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 18px", padding: "18px 22px", borderTop: "1px solid rgba(251,246,244,0.1)" }}>
                    {" "}
                    <span style={{ position: "relative", flex: "none", width: "168px", aspectRatio: "16 / 9", borderRadius: "10px", overflow: "hidden", display: "block" }}>
                      <img src={medio("24c400e937d5437553e2545c9eeb5499")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                      <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "36px", height: "36px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", border: "1.5px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px", marginLeft: "2px" }} fill="#FBF6F4">
                          <path d="M6 3.5l15 8.5-15 8.5z" />
                        </svg>
                      </span>
                      <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "4px", background: "#F8CCD7" }}></span>
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "600", color: "#C79AA2", width: "26px" }}>
                      01
                    </span>
                    {" "}
                    <span style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.25" }}>
                        ¿Qué es el crédito?
                      </span>
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                        34 min · Material: Guía: cómo funciona el crédito en EE. UU.
                      </span>
                    </span>
                    {" "}
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                      Completada
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 18px", padding: "18px 22px", borderTop: "1px solid rgba(251,246,244,0.1)", background: "rgba(248,204,215,0.07)" }}>
                    {" "}
                    <span style={{ position: "relative", flex: "none", width: "168px", aspectRatio: "16 / 9", borderRadius: "10px", overflow: "hidden", display: "block" }}>
                      <img src={medio("56a9d6d76729351ff3538f02e4c2162a")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                      <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "36px", height: "36px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", border: "1.5px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "13px", height: "13px", marginLeft: "2px" }} fill="#FBF6F4">
                          <path d="M6 3.5l15 8.5-15 8.5z" />
                        </svg>
                      </span>
                      <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "4px", background: "rgba(251,246,244,0.25)" }}>
                        <span style={{ display: "block", width: "56%", height: "4px", background: "#F8CCD7" }}></span>
                      </span>
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "600", color: "#C79AA2", width: "26px" }}>
                      02
                    </span>
                    {" "}
                    <span style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.25" }}>
                        La importancia de tener un buen crédito en USA (te califica como persona)
                      </span>
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                        41 min · Material: Lista: lo que el banco revisa de ti
                      </span>
                    </span>
                    {" "}
                    <a href={"#"} style={{ background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "14px", padding: "9px 16px", borderRadius: "999px" }}>
                      Continuar
                    </a>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 18px", padding: "18px 22px", borderTop: "1px solid rgba(251,246,244,0.1)" }}>
                    {" "}
                    <span style={{ position: "relative", flex: "none", width: "168px", aspectRatio: "16 / 9", borderRadius: "10px", overflow: "hidden", display: "block" }}>
                      <img src={medio("7a6a42e43b29fd4ab32fc4cdba0df617")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(0.4) brightness(0.7)" }} />
                      <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "36px", height: "36px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", border: "1.5px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="5" y="11" width="14" height="9" rx="2" />
                          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                        </svg>
                      </span>
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "600", color: "#C79AA2", width: "26px" }}>
                      03
                    </span>
                    {" "}
                    <span style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.25" }}>
                        ¿Para qué sirve el crédito?
                      </span>
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                        33 min · Material: Mapa de usos del crédito
                      </span>
                    </span>
                    {" "}
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                      Con Siguiente nivel
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 18px", padding: "18px 22px", borderTop: "1px solid rgba(251,246,244,0.1)" }}>
                    {" "}
                    <span style={{ position: "relative", flex: "none", width: "168px", aspectRatio: "16 / 9", borderRadius: "10px", overflow: "hidden", display: "block" }}>
                      <img src={medio("7eaccddc48bce578a3a2d55aafbe7428")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(0.4) brightness(0.7)" }} />
                      <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "36px", height: "36px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", border: "1.5px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="5" y="11" width="14" height="9" rx="2" />
                          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                        </svg>
                      </span>
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "600", color: "#C79AA2", width: "26px" }}>
                      04
                    </span>
                    {" "}
                    <span style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.25" }}>
                        Cómo se calcula tu puntaje
                      </span>
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                        44 min · Material: Calculadora de tu puntaje
                      </span>
                    </span>
                    {" "}
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                      Con Siguiente nivel
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 18px", padding: "18px 22px", borderTop: "1px solid rgba(251,246,244,0.1)" }}>
                    {" "}
                    <span style={{ position: "relative", flex: "none", width: "168px", aspectRatio: "16 / 9", borderRadius: "10px", overflow: "hidden", display: "block" }}>
                      <img src={medio("24c400e937d5437553e2545c9eeb5499")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(0.4) brightness(0.7)" }} />
                      <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "36px", height: "36px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", border: "1.5px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="5" y="11" width="14" height="9" rx="2" />
                          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                        </svg>
                      </span>
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "600", color: "#C79AA2", width: "26px" }}>
                      05
                    </span>
                    {" "}
                    <span style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.25" }}>
                        Estrategias para usarlo a tu favor
                      </span>
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                        52 min · Material: Plan de 12 meses para subir tu puntaje
                      </span>
                    </span>
                    {" "}
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                      Con Siguiente nivel
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 18px", padding: "18px 22px", borderTop: "1px solid rgba(251,246,244,0.1)" }}>
                    {" "}
                    <span style={{ position: "relative", flex: "none", width: "168px", aspectRatio: "16 / 9", borderRadius: "10px", overflow: "hidden", display: "block" }}>
                      <img src={medio("56a9d6d76729351ff3538f02e4c2162a")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(0.4) brightness(0.7)" }} />
                      <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "36px", height: "36px", borderRadius: "50%", background: "rgba(20,8,11,0.6)", border: "1.5px solid #FBF6F4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "14px", height: "14px" }} fill="none" stroke="#FBF6F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="5" y="11" width="14" height="9" rx="2" />
                          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                        </svg>
                      </span>
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: "600", color: "#C79AA2", width: "26px" }}>
                      06
                    </span>
                    {" "}
                    <span style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.25" }}>
                        Hábitos para un puntaje crediticio sano
                      </span>
                      <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                        37 min · Material: Hábitos para revisar cada mes
                      </span>
                    </span>
                    {" "}
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                      Con Siguiente nivel
                    </span>
                  </div>
                </div>
              </section>
            </div>
            <aside style={{ flex: "1 1 280px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ background: "rgba(251,246,244,0.05)", border: "1px solid rgba(251,246,244,0.12)", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.18em", color: "#C79AA2" }}>
                  TU EXPERTO
                </span>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#4A111D", border: "2px solid #F8CCD7", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "500" }}>
                    AC
                  </span>
                  <span style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "17px", fontWeight: "500" }}>
                      Experto invitado
                    </span>
                    <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "13px", color: "#C79AA2" }}>
                      Asesor de crédito
                    </span>
                  </span>
                </div>
                {" "}
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#E9CFD3" }}>
                  Aquí va quién es, su experiencia y por qué sabe del tema.
                </span>
                {" "}
              </div>
              <div style={{ background: "rgba(251,246,244,0.05)", border: "1px solid rgba(251,246,244,0.12)", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.18em", color: "#C79AA2" }}>
                  HERRAMIENTAS DEL PROGRAMA
                </span>
                {" "}
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#E9CFD3" }}>
                  Las tarjetas y apps que recomendamos en las clases, con su enlace directo.
                </span>
                {" "}
                <a href={"#"} style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", fontWeight: "600", color: "#FBF6F4", borderBottom: "2px solid #F8CCD7", paddingBottom: "2px", alignSelf: "flex-start" }}>
                  Ver herramientas
                </a>
                {" "}
              </div>
              <div style={{ background: "linear-gradient(160deg, #4A111D 0%, #2A1418 100%)", border: "1px solid rgba(248,204,215,0.22)", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontSize: "18px", fontWeight: "500" }}>
                  ¿Quieres un plan para tu crédito?
                </span>
                {" "}
                <span style={{ fontFamily: "Inter, Helvetica, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#E9CFD3" }}>
                  En la mentoría financiera 1 a 1 revisamos tu caso cada semana.
                </span>
                {" "}
                {rutaVisible("/portal/siguiente-nivel/planes") && (
                  <a href={"/portal/siguiente-nivel/planes"} style={{ alignSelf: "flex-start", background: "#F8CCD7", color: "#4A111D", fontFamily: "Inter, Helvetica, sans-serif", fontWeight: "600", fontSize: "14px", padding: "10px 18px", borderRadius: "999px" }}>
                    Ver mentoría
                  </a>
                )}
                {" "}
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
