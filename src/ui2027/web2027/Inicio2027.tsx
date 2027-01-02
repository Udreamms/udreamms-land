"use client";

import BotonHazloTu from "@/ui2027/BotonHazloTu";
import { ENLACES, enlace } from "@/config/enlaces";
import { Cabecera, Directores, Flota, FormularioAsesoria, Historias, ListaEspera, Pie, VideoPortal, VideosPortada } from "./Partes";
import "./web2027.css";

/*
 * Inicio 2027, tal como la persona lo aprobó en la muestra el 2027-01-01
 * (https://claude.ai/artifact/5dGiXZmaaFudKsGgzA6q3E). Una sola página para escritorio y celular.
 */

const PORTADA = ["/medios/portada/hollywood", "/medios/portada/golden-gate"];

/** Cinta de fotos que se mueve sola (se repite dos veces para que no tenga fin). */
const GALERIA = [
  "2568b63937455c85d390a9b21b6b786e", // atardecer
  "ba3664dbff7171b8913d99767fea717b", // estadio
  "38574268937710040ebd922f018521ad", // campus
  "062f9231bae61ba97597a07d8e24c41e", // tenis
  "213bcb1481a365a215f0ad4d8b00b91a",
  "0b73abfe53545e1af58c4217d5752af3", // bosque
  "df3b257c4d38e11fcae653c0c75a8a8a",
  "b10029cbc68002361397b3b65984f4b1", // amigos
  "5ac4e5f7ab60107d669cf768829d2b6b",
];

const ETAPAS: [string, string, string[]][] = [
  ["Etapa 1", "Antes de aplicar", ["Evaluación de tu perfil, gratis", "Te decimos con honestidad si estás listo", "Libro digital, si prefieres hacerlo solo"]],
  ["Etapa 2", "Tu visa", ["Aplicamos a tu mejor escuela de inglés", "I-20 y documentos para la embajada", "3 simulaciones de entrevista en español", "Tu portal Udreamms para seguir cada paso de tu proceso"]],
  ["Etapa 3", "Tu llegada", ["En Utah, te recibimos en el aeropuerto", "Te ayudamos a encontrar tu vivienda", "Guía para tu banco, celular y licencia de conducir"]],
  ["Etapa 4", "Tu vida de estudiante · Próximamente", ["Lo esencial para comenzar tu nueva etapa: abrir tu cuenta bancaria, sacar tu licencia de conducir y tu chip de celular", "Mentoría 1 a 1 en tu primer mes", "Te impulsamos a crecer y aprovechar al máximo tu etapa de estudiante"]],
];

const PREGUNTAS: [string, React.ReactNode][] = [
  ["¿Y si me rechazan la visa?", "En la asesoría revisamos tu perfil antes de empezar: tus estudios, tu trabajo, tu familia y tus bienes en tu país. Si no estás listo, te lo decimos. Y si te rechazan, analizamos el rechazo contigo y te damos 2 simulaciones extra."],
  ["¿Cuánto dinero necesito en el banco?", "El mínimo es de $10,000 en tu estado de cuenta. No tienen que ser tuyos: puedes juntar hasta 3 patrocinadores, como tus padres o familiares."],
  ["¿Necesito saber inglés?", "No. Vas a estudiar inglés allá. Si quieres llegar con ventaja, puedes empezar con nuestras clases online."],
  ["¿Son agentes oficiales?", "Sí. Trabajamos directo con las escuelas y puedes confirmarlo con ellas."],
  ["¿La asesoría tiene costo?", "No. Son 25 minutos gratis con un agente, para personas que ya tienen pasaporte y estado de cuenta y quieren iniciar su proceso."],
  ["¿Me ayudan cuando llego a Estados Unidos?", "Sí, con el plan Llegada: te ayudamos a encontrar tu vivienda, te damos el kit para tu licencia de conducir, banco y celular, y una mentoría 1 a 1 cada semana tu primer mes. En Utah, te recibimos en el aeropuerto."],
  ["¿Puedo hacer el trámite solo?", <>Sí, con nuestro libro digital. <a href="/libro">Conoce el libro</a></>],
];

export default function Inicio2027() {
  return (
    <div className="w27">
      <Cabecera pagina="inicio" />

      {/* 1 Portada */}
      <section className="hero" id="inicio">
       <VideosPortada videos={PORTADA} />
       <div className="velo"></div>
       <div className="wrap">
        <div className="htxt">
        <p className="eti">Visa de estudiante F-1</p>
        <h1>Todo lo que necesitas para <b>estudiar en Estados Unidos</b>, en un solo lugar.</h1>
        <p className="sub">Llevamos 3 años acompañando a personas como tú.</p>
        </div>
       </div>
      </section>

      {/* 2 Cifras */}
      <section className="cifras">
       <div className="wrap">
        <div className="grid5">
         <div><b>+100</b><span>estudiantes aprobados</span></div>
         <div><b>3 años</b><span>ayudando a estudiantes</span></div>
         <div><b>4</b><span>escuelas de inglés aliadas</span></div>
         <div><b>+8</b><span>estados</span></div>
         <div><b>Oficiales</b><span>agentes de escuelas de inglés</span></div>
        </div>
       </div>
      </section>

      {/* 3 Formulario */}
      <section className="bloque" id="evaluacion">
       <div className="wrap eval">
        <div>
         <p className="eti">Asesoría gratis · 25 minutos</p>
         <h2>¿Quieres saber si estás <em>listo?</em></h2>
         <ul>
          <li>Revisamos tu perfil con honestidad.</li>
          <li>Te decimos si estás listo para aplicar y qué hacer primero.</li>
          <li>Sin costo y por videollamada.</li>
         </ul>
        </div>
        <FormularioAsesoria />
       </div>
      </section>

      {/* 4 Galería */}
      <section className="bloque" id="galeria" style={{ paddingTop: "0" }}>
       <div className="wrap">
        <h2>Vive la aventura de ser <em>estudiante internacional</em></h2>
        <p className="intro">Campus, partidos, playas y amigos de todo el mundo. El próximo puedes ser tú.</p>
       </div>
       <div className="cinta" aria-label="Fotos de estudiantes en Estados Unidos"><div className="pista">{[...GALERIA, ...GALERIA].map((f, i) => <img key={i} src={`/medios/${f}.jpg`} alt={i < GALERIA.length ? "Estudiantes en Estados Unidos" : ""} aria-hidden={i < GALERIA.length ? undefined : true} />)}</div></div>
      </section>

      <Historias />
      <Directores />

      {/* 6 Etapas */}
      <section className="bloque" id="proyecto">
       <div className="wrap">
        <p className="eti">Tu proyecto completo</p>
        <h2>Mucho más que <em>una visa.</em></h2>
        <p className="intro">Te acompañamos desde que empiezas a soñarlo en tu país hasta tus primeros meses como estudiante en EE. UU.</p>
        <div className="etapas">{ETAPAS.map(([a, b, c]) => <div className="etapa" key={a}><span>{a}</span><h3>{b}</h3><div>{c.map((x) => <span className="punto" key={x}>{x}</span>)}</div></div>)}</div>
        <span className="desliza">Desliza para ver las 4 etapas →</span>
       </div>
      </section>

      {/* 7 Pasos */}
      <section className="bloque" id="como" style={{ paddingTop: "0" }}>
       <div className="wrap pasos">
        <div>
         <p className="eti">Cómo empezamos</p>
         <h2>Tu visa de estudiante en <em>3 pasos</em></h2>
         <p className="intro">No necesitas saber nada del proceso. Nosotros te guiamos.</p>
         <a className="vinculo" href="/visa">Conoce todo sobre la visa de estudiante →</a>
         <div style={{ marginTop: "18px" }}>
          <div className="paso"><span className="n">01</span><div><h3>Déjanos tus datos.</h3><p>Y responde 4 preguntas rápidas para saber si calificas.</p></div></div>
          <div className="paso"><span className="n">02</span><div><h3>Asesoría gratis de 25 minutos.</h3><p>Revisamos tu perfil con honestidad y te decimos si estás listo para aplicar.</p></div></div>
          <div className="paso"><span className="n">03</span><div><h3>Te preparamos.</h3><p>Escuela, I-20, documentos y 3 simulaciones de entrevista. Sigues cada avance en tu portal.</p></div></div>
         </div>
         <a className="btn" href="#evaluacion">Agenda tu asesoría gratis</a>
         <p className="tras">Y cuando te aprueban, seguimos contigo.</p>
        </div>
        <VideoPortal />
       </div>
      </section>

      {/* 8 Planes */}
      <section className="bloque planes" id="planes">
       <div className="wrap">
        <p className="eti">Planes</p>
        <h2>Un plan para cada etapa de <em>tu proyecto</em></h2>
        <p className="intro">Hazlo tú mismo con nuestro programa paso a paso, o deja que el equipo Udreamms lo haga por ti. Tú eliges.</p>
        <div className="lista-planes">
         <div className="plan">
          <span className="tag">Si te estás preparando</span>
          <h3>Prepárate</h3>
          <span className="precio">$9.99 <small>pago único</small></span>
          <p>Nuestro libro digital con cada paso de la visa y los enlaces oficiales del gobierno de EE. UU.</p>
          <div><span className="punto">Libro digital: tu visa de estudiante en 30 días</span><span className="punto">Enlaces oficiales para cada trámite</span><span className="punto">De regalo: Plan de 30 días imprimible</span></div>
          <a className="btn linea" href={enlace(ENLACES.stripeLibro, "/libro")}>Comprar el libro</a>
         </div>
         <div className="plan top">
          <span className="tag">★ Más elegido</span>
          <h3>Hazlo tú</h3>
          <span className="precio">$47 <small>pago único</small></span>
          <p>Todo el proceso de tu visa F-1 en video, actualizado para 2027.</p>
          <i>Es el mismo camino que sigue nuestro equipo, por una fracción del precio del plan Esencial.</i>
          <div><span className="punto">8 lecciones en video, actualizadas 2027</span><span className="punto">Cada enlace oficial del gobierno de EE. UU., justo en el paso donde lo necesitas</span><span className="punto">Las 12 preguntas del cónsul y lo que busca en cada una</span><span className="punto">Actualizaciones gratis si el proceso cambia</span></div>
          <span className="regalo"><b>De regalo:</b> El libro digital · Plan de 30 días imprimible</span>
          <BotonHazloTu className="btn claro" href={enlace(ENLACES.stripeHazloTu, "#planes")}>Empieza hoy →</BotonHazloTu>
          <span className="seg">Pago seguro · Acceso inmediato</span>
         </div>
         <div className="plan">
          <span className="tag">Lo hacemos por ti</span>
          <h3>Esencial</h3>
          <span className="precio">$380 <small>por persona</small></span>
          <p>El equipo Udreamms hace todo tu trámite y te prepara para la entrevista.</p>
          <div><span className="punto">Escuela de inglés y aplicación</span><span className="punto">I-20 y documentos para la embajada</span><span className="punto">3 simulaciones de entrevista en vivo, 1 a 1</span><span className="punto">Tu portal de seguimiento</span><span className="punto">Lista de documentos personalizada para tu cita</span><span className="punto">Si te niegan la visa, tus siguientes simulaciones de entrevista son gratis</span></div>
          <a className="btn" href="#evaluacion">Agenda tu asesoría gratis</a>
         </div>
         <div className="plan">
          <span className="tag">Hasta que llegas</span>
          <h3>Llegada</h3>
          <span className="precio">$449 <small>por persona</small></span>
          <p>Todo lo de Esencial, más:</p>
          <div><span className="punto">Curso Vida en EE. UU. (próximamente): los trámites para empezar tu etapa de estudiante</span><span className="punto">Buscamos tu vivienda y hacemos la aplicación por ti</span><span className="punto">En Utah, te recibimos en el aeropuerto</span><span className="punto">Mentoría 1 a 1 cada semana tu primer mes, para que llegues listo a tu nueva etapa</span></div>
          <a className="btn" href="#evaluacion">Agenda tu asesoría gratis</a>
         </div>
        </div>
        <p className="duda">¿No sabes cuál elegir? <a href="#evaluacion">Agenda tu asesoría gratis de 25 minutos</a> y lo vemos juntos.</p>
       </div>
      </section>

      {/* 9 Garantía */}
      <section className="bloque" id="garantia">
       <div className="wrap">
        <div className="garantia">
         <h2>Si te rechazan, <em>no te dejamos solo.</em></h2>
         <p>Analizamos contigo el rechazo y te damos 2 simulaciones extra.</p>
         <p className="chico">No prometemos la visa: la decide el cónsul. Lo que sí prometemos es prepararte para tu mejor oportunidad.</p>
        </div>
       </div>
      </section>

      {/* 10 Preguntas */}
      <section className="bloque" id="preguntas" style={{ paddingTop: "0" }}>
       <div className="wrap">
        <h2>Preguntas <em>frecuentes</em></h2>
        <p className="intro">Todo lo que necesitas saber del proceso, aquí.</p>
        <div className="faq">{PREGUNTAS.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}</div>
       </div>
      </section>

      {/* 11 Cierre */}
      <section className="bloque" id="agenda" style={{ paddingTop: "0" }}>
       <div className="wrap">
        <div className="cierre">
         <div>
          <p className="eti">Tu primer paso</p>
          <h2>¿Listo para vivir <em>esta aventura</em>?</h2>
          <p className="intro">Déjanos tus datos y agenda tu asesoría gratis de 25 minutos con un agente.</p>
         </div>
          <FormularioAsesoria />
        </div>
       </div>
      </section>

      {/* 12 Lista y pie */}
      <section className="bloque" id="lista" style={{ paddingTop: "0" }}>
       <div className="wrap">
        <div className="lista">
         <div>
          <h2>¿Ya estás en Estados Unidos?</h2>
          <p>Estamos preparando algo para ti. Déjanos tu correo y sé de los primeros en saberlo.</p>
         </div>
         <ListaEspera />
        </div>
       </div>
      </section>

      <Pie pagina="inicio" />

      <Flota destino="#evaluacion" />
    </div>
  );
}
