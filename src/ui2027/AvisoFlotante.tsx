"use client";

/** Aviso que se queda a la vista (el globito del navegador desaparece solo y se pierde). */
export default function AvisoFlotante({ texto, alCerrar }: { texto: string; alCerrar: () => void }) {
  if (!texto) return null;
  return (
    <div role="status" aria-live="polite" style={{ position: "fixed", left: "50%", bottom: "24px", transform: "translateX(-50%)", zIndex: 50, width: "min(520px, calc(100% - 32px))", boxSizing: "border-box", background: "#4A111D", color: "#FBF6F4", borderRadius: "16px", padding: "16px 44px 16px 18px", fontFamily: "Inter, system-ui, sans-serif", fontSize: "15px", lineHeight: "1.5", boxShadow: "0 18px 40px rgba(42,20,24,0.3)" }}>
      {texto}
      <button type="button" onClick={alCerrar} aria-label="Cerrar aviso" style={{ position: "absolute", top: "10px", right: "10px", width: "28px", height: "28px", border: "none", borderRadius: "50%", background: "rgba(255,255,255,0.12)", color: "#FBF6F4", cursor: "pointer", fontSize: "16px", lineHeight: "1" }}>
        ×
      </button>
    </div>
  );
}
