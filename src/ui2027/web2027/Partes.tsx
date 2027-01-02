"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { enviarPaso, guardarOrigen, recordarContacto, sesionEmbudo } from "@/ui2027/embudo";
import SelectorPais, { PAISES, type Pais } from "@/ui2027/SelectorPais";
import VideoYouTube from "@/ui2027/VideoYouTube";
import { HISTORIAS, VIDEO_DIRECTORES } from "@/config/videos";
import { ENLACES } from "@/config/enlaces";
import { medio } from "@/config/medios";
import { enviarClaseIngles } from "@/ui2027/ingles";

/*
 * Piezas comunes de Inicio y Visa (diseño 2027 aprobado el 2027-01-01).
 * Los estilos están en web2027.css, todo dentro de .w27.
 */

const Logo = ({ trazo = "#fff" }: { trazo?: string }) => (
  <svg viewBox="0 0 200 200" width="32" height="32" aria-hidden="true">
    <path d="M58 84 V112 A42 42 0 0 0 142 112 V58" fill="none" stroke={trazo} strokeWidth="20" strokeLinecap="round" />
    <circle cx="100" cy="76" r="16" fill="#F8CCD7" />
  </svg>
);

/** Menú de arriba. En Inicio, "Inicio" sube a la portada; en Visa, lleva a la Home. */
export function Cabecera({ pagina }: { pagina: "inicio" | "visa" }) {
  const inicio = pagina === "inicio" ? "#inicio" : "/";
  const menu = useRef<HTMLDetailsElement>(null);
  const cerrar = () => menu.current && (menu.current.open = false);
  return (
    <header>
      <a className="logo" href={inicio}>
        <Logo />
        UDREAMMS
      </a>
      <nav>
        <a href={inicio}>Inicio</a>
        <a className={pagina === "visa" ? "nav-on" : undefined} href="/visa">Visa de estudiante</a>
        <a href="/libro">Libro digital</a>
      </nav>
      <details className="menu" ref={menu}>
        <summary aria-label="Menú">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </summary>
        <div>
          <a href={inicio} onClick={cerrar}>Inicio</a>
          <a href="/visa" onClick={cerrar}>Visa de estudiante</a>
          <a href="/libro" onClick={cerrar}>Libro digital</a>
          <a href={pagina === "inicio" ? "#evaluacion" : "/#evaluacion"} onClick={cerrar}>Agenda tu asesoría gratis</a>
        </div>
      </details>
    </header>
  );
}

/** Videos de fondo de la portada. Con varios, pasa de uno a otro con un fundido; con uno, se repite. */
export function VideosPortada({ videos }: { videos: string[] }) {
  const a = useRef<HTMLVideoElement>(null);
  const b = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    let act = a.current!;
    let sig = b.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      act.pause();
      return;
    }
    act.play().catch(() => {});
    if (videos.length < 2) return;
    let i = 0;
    let espera: ReturnType<typeof setTimeout> | undefined;
    const cargar = () => {
      const k = (i + 1) % videos.length;
      sig.poster = videos[k] + ".jpg";
      sig.src = videos[k] + ".mp4";
      sig.load();
    };
    const pasar = () => {
      i = (i + 1) % videos.length;
      sig.currentTime = 0;
      sig.play().catch(() => {});
      sig.classList.add("on");
      act.classList.remove("on");
      act.removeEventListener("ended", pasar);
      sig.addEventListener("ended", pasar);
      [act, sig] = [sig, act];
      espera = setTimeout(cargar, 1100);
    };
    cargar();
    act.addEventListener("ended", pasar);
    return () => {
      clearTimeout(espera);
      a.current?.removeEventListener("ended", pasar);
      b.current?.removeEventListener("ended", pasar);
    };
  }, [videos]);
  return (
    <div className="fondo">
      <video ref={a} muted playsInline autoPlay preload="auto" poster={videos[0] + ".jpg"} src={videos[0] + ".mp4"} className="on" loop={videos.length < 2} />
      <video ref={b} muted playsInline preload="none" />
    </div>
  );
}

/** Formulario de asesoría gratis: paso 1 del embudo (guarda en el tablero de leads y sigue a /filtro). */
export function FormularioAsesoria() {
  const router = useRouter();
  const nombre = useRef<HTMLInputElement>(null);
  const numero = useRef<HTMLInputElement>(null);
  const correo = useRef<HTMLInputElement>(null);
  const [pais, setPais] = useState<Pais>(PAISES[0]);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => guardarOrigen(), []);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (enviando) return;
    const n = nombre.current;
    if (n) n.setCustomValidity(n.value.trim().split(/\s+/).length < 2 ? "Escribe tu nombre y tu apellido" : "");
    for (const campo of [nombre.current, numero.current, correo.current]) {
      if (campo && !campo.reportValidity()) return;
    }
    setEnviando(true);
    recordarContacto(nombre.current?.value || "", pais.nombre);
    await enviarPaso("contacto", {
      nombre: nombre.current?.value,
      whatsapp: pais.codigo + " " + (numero.current?.value || ""),
      pais: pais.nombre,
      correo: correo.current?.value,
    });
    router.push("/filtro");
  }

  return (
    <form className="form" noValidate onSubmit={enviar}>
      <div className="barrita"><i></i></div>
      <h3>Agenda tu asesoría gratis con un agente</h3>
      <p>25 minutos para guiarte en los siguientes pasos de tu visa de estudiante.</p>
      <label>
        Nombre y apellido *
        <input ref={nombre} type="text" name="nombre" autoComplete="name" required minLength={2} placeholder="Tu nombre y apellido" />
      </label>
      <label>
        WhatsApp *
        <span className="tel">
          <SelectorPais valor={pais} onCambio={setPais} />
          <input ref={numero} type="tel" name="whatsapp" inputMode="tel" autoComplete="tel-national" required pattern="[0-9 ]{7,15}" placeholder="Número" />
        </span>
      </label>
      <label>
        Correo *
        <input ref={correo} type="email" name="correo" autoComplete="email" required placeholder="tu@correo.com" />
      </label>
      <button className="btn" type="submit" disabled={enviando}>
        {enviando ? "Enviando…" : "Quiero mi asesoría gratis"}
      </button>
      <p className="legal">
        Tus datos están seguros. · <a href="/privacidad">Política de privacidad</a>
      </p>
    </form>
  );
}

const BANDERA: Record<string, string> = { Colombia: "co", Panamá: "pa", Perú: "pe", Bolivia: "bo", Ecuador: "ec" };

/** Historias reales: 6 tarjetas con foto, bandera y su video de YouTube. */
export function Historias() {
  return (
    <section className="bloque hist" id="historias">
      <div className="wrap">
        <p className="eti">Historias reales</p>
        <h2>Ellos ya lo hicieron <em>realidad</em></h2>
        <div className="carrusel" aria-label="Historias de estudiantes">
          {HISTORIAS.map((h) => (
            <a key={h.nombre} className="tarjeta" href={`https://www.youtube.com/shorts/${h.video}`} target="_blank" rel="noopener">
              <div className="cuadro">
                <img src={h.foto} alt={h.nombre} loading="lazy" />
                <span className="play">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M8 5l11 7-11 7z" /></svg>
                  Ver historia
                </span>
              </div>
              <div className="pie">
                <small>Visa aprobada</small>
                <b>{h.nombre}</b>
                <small>
                  {BANDERA[h.detalle] && <img className="bandera" src={`/medios/banderas/${BANDERA[h.detalle]}.svg`} alt="" />}
                  {h.detalle}
                </small>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Entrevista con directores de escuelas: se reproduce ahí mismo (YouTube). */
export function Directores() {
  return (
    <section className="bloque dir2" id="entrevista">
      <div className="wrap">
        <p className="eti">Desde las escuelas</p>
        <h2>
          Directores de escuelas en Estados Unidos hablan de Udreamms<sup className="reg">®</sup>
        </h2>
        <div className="pantalla2">
          <VideoYouTube id={VIDEO_DIRECTORES.id} desde={VIDEO_DIRECTORES.desde} titulo="Directores de escuelas hablan de Udreamms" foto="/medios/portada/directores.jpg" />
          <span className="play2">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#2A1418"><path d="M8 5l11 7-11 7z" /></svg>
          </span>
        </div>
        <p className="dur">Entrevista completa · 9 minutos</p>
      </div>
    </section>
  );
}

/** Video del portal (el mismo de la web en uso). */
export function VideoPortal() {
  return (
    <div className="portal">
      <video src={medio("a1ec1ca2c86c87f3bef6acfc1a455d8c")} poster="/medios/9b007189c2a010cfcede366bd33317a4.jpg" autoPlay muted loop playsInline aria-label="Así se ve tu portal Udreamms" />
      <p>Así se ve tu portal Udreamms</p>
    </div>
  );
}

export function Pie({ pagina }: { pagina: "inicio" | "visa" }) {
  return (
    <footer>
      <div className="wrap">
        <span className="logo" style={{ color: "var(--crema)" }}>
          <Logo trazo="#FBF6F4" />
          UDREAMMS
        </span>
        <div className="enl">
          <a href="/privacidad">Política de privacidad</a>
          <a href="/terminos">Términos y reembolsos</a>
          {pagina === "inicio" ? <a href="/visa">Visa de estudiante</a> : <a href="/">Inicio</a>}
          <a href="/libro">Libro digital</a>
          <a href="/referidos">Recomienda y gana</a>
        </div>
        <div className="redes">
          <a href={ENLACES.instagram} target="_blank" rel="noopener" aria-label="Udreamms en Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
          </a>
          <a href={ENLACES.youtube} target="_blank" rel="noopener" aria-label="Udreamms en YouTube">
            <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.2.4-3.8.4-3.8s0-2.6-.4-3.8z" /><path fill="#43151F" d="M10 15.2V8.8l5.2 3.2z" /></svg>
          </a>
        </div>
        <span>© 2027 Udreamms</span>
        <small>
          Udreamms es una agencia privada de asesoría educativa. No es una entidad del gobierno de Estados Unidos ni de ningún consulado. La decisión final sobre tu visa siempre es del cónsul.
        </small>
      </div>
    </footer>
  );
}

/** Botón flotante "Comenzar": aparece cuando la portada ya no se ve. */
export function Flota({ destino }: { destino: string }) {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const o = new IntersectionObserver(([e]) => setVer(!e.isIntersecting));
    o.observe(hero);
    return () => o.disconnect();
  }, []);
  return (
    <div className={ver ? "flota ver" : "flota"}>
      <span>Asesoría gratis · 25 min</span>
      <a href={destino}>Comenzar</a>
    </div>
  );
}

/** "¿Ya estás en Estados Unidos?": guarda el correo en el tablero de leads (paso "lista"). */
export function ListaEspera() {
  const [estado, setEstado] = useState<"" | "enviando" | "listo" | "error">("");
  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const correo = e.currentTarget.querySelector<HTMLInputElement>('input[name="correo"]');
    if (!correo || !correo.reportValidity() || estado === "enviando") return;
    setEstado("enviando");
    try {
      const r = await fetch("/api/evaluacion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: sesionEmbudo(), paso: "lista", correo: correo.value }),
      });
      setEstado(r.ok ? "listo" : "error");
    } catch {
      setEstado("error");
    }
  }
  if (estado === "listo") return <p style={{ flexBasis: "100%", fontWeight: 600 }}>¡Listo! Te avisaremos a tu correo.</p>;
  return (
    <form noValidate onSubmit={enviar}>
      <label>
        Correo
        <input name="correo" type="email" autoComplete="email" required placeholder="tu@correo.com" />
      </label>
      <button className="btn" type="submit" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando…" : "Avísame"}
      </button>
      {estado === "error" && <p className="enviar-error" style={{ flexBasis: "100%" }}>No se pudo enviar. Intenta otra vez.</p>}
    </form>
  );
}

/** "Pide tu primera clase gratis" (Visa, bloque Inglés online): guarda en el tablero de leads. */
export function FormularioIngles() {
  const [nivel, setNivel] = useState("");
  const [pais, setPais] = useState<Pais>(PAISES[0]);
  const [listo, setListo] = useState(false);
  if (listo) {
    return (
      <div className="form">
        <h3>¡Listo!</h3>
        <p>Un agente te escribe por WhatsApp para coordinar tu primera clase gratis.</p>
      </div>
    );
  }
  return (
    <form className="form" noValidate onSubmit={(e) => e.preventDefault()}>
      <h3>Pide tu primera clase gratis</h3>
      <label>
        Nombre
        <input name="nombre" type="text" autoComplete="name" required minLength={2} placeholder="Tu nombre y apellido" />
      </label>
      <label>
        WhatsApp
        <span className="tel">
          <SelectorPais valor={pais} onCambio={setPais} />
          <input name="whatsapp" type="tel" inputMode="tel" autoComplete="tel-national" required placeholder="Número" />
        </span>
      </label>
      <label>
        Correo
        <input name="correo" type="email" autoComplete="email" required placeholder="tu@correo.com" />
      </label>
      <div className="grupo">
        ¿Cuál es tu nivel de inglés hoy?
        <div className="niveles">
          {["Básico", "Intermedio", "Avanzado"].map((n) => (
            <button key={n} type="button" aria-pressed={nivel === n} onClick={() => setNivel(n)}>
              {n}
            </button>
          ))}
        </div>
      </div>
      <button className="btn" type="submit" onClick={(e) => enviarClaseIngles(e, nivel, () => setListo(true), pais.codigo)}>
        Quiero mi primera clase gratis
      </button>
    </form>
  );
}
