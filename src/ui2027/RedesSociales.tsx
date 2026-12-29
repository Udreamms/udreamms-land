import { ENLACES } from "@/config/enlaces";

const caja = { width: "40px", height: "40px", borderRadius: "50%", border: "1.5px solid #8A3A4A", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#FBF6F4" } as const;

/** Instagram y YouTube de Udreamms, para el pie de página. */
export default function RedesSociales() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}>
      <a href={ENLACES.instagram} target="_blank" rel="noopener noreferrer" aria-label="Udreamms en Instagram" style={caja}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a href={ENLACES.youtube} target="_blank" rel="noopener noreferrer" aria-label="Udreamms en YouTube" style={caja}>
        <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.2.4-3.8.4-3.8s0-2.6-.4-3.8z" />
          <path fill="#4A111D" d="M10 15.2V8.8l5.2 3.2z" />
        </svg>
      </a>
    </span>
  );
}
