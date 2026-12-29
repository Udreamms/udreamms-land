import Link from "next/link";

export default function NoEncontrada() {
  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px", padding: "40px 24px", textAlign: "center", background: "#FBF6F4", color: "#2A1418", fontFamily: "Inter, system-ui, sans-serif" }}>
      <span style={{ fontFamily: "Jost, Helvetica, sans-serif", fontSize: "34px", color: "#4A111D" }}>
        Udreamms<span style={{ color: "#F8CCD7" }}>.</span>
      </span>
      <h1 style={{ margin: 0, fontFamily: "Jost, Helvetica, sans-serif", fontWeight: 400, fontSize: "30px" }}>Esta página no existe</h1>
      <Link href="/" style={{ display: "inline-flex", alignItems: "center", height: "50px", padding: "0 26px", borderRadius: "999px", background: "#4A111D", color: "#FBF6F4", fontWeight: 600, textDecoration: "none" }}>
        Ir al inicio
      </Link>
    </main>
  );
}
