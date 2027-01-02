"use client";

import { Cabecera, Directores, Flota, FormularioIngles, Historias, Pie, VideoPortal, VideosPortada } from "./Partes";
import "./web2027.css";

/*
 * Visa de estudiante 2027, tal como la persona la aprobó en la muestra el 2027-01-01
 * (https://claude.ai/artifact/5dGiXZmaaFudKsGgzA6q3E, visa.html). Una sola página para escritorio y celular.
 */

const PORTADA = ["/medios/portada/graduacion"];

export default function Visa2027() {
  return (
    <div className="w27">
      <Cabecera pagina="visa" />

      {/* 1 Portada */}
      <section className="hero" id="inicio">
       <VideosPortada videos={PORTADA} />
       <div className="velo"></div>
       <div className="wrap">
        <div className="htxt">
        <p className="eti">Visa de estudiante F-1</p>
        <h1>Tu visa de estudiante es <b>solo el primer paso.</b></h1>
        <p className="sub">Te acompañamos hasta verte crecer.</p>
        </div>
       </div>
      </section>

      {/* 2 Por dónde empiezo */}
      <section className="empiezo" aria-label="¿Por dónde empiezo?">
       <div className="wrap">
        <h2>¿Por dónde empiezo?</h2>
        <div className="e4">
         <a href="#etapa-1"><span><small>Etapa 1</small><b>Requisitos y documentos</b></span><i>→</i></a>
         <a href="#etapa-2"><span><small>Etapa 2</small><b>Proceso de visa</b></span><i>→</i></a>
         <a href="#etapa-3"><span><small>Etapa 3</small><b>Preparativos de viaje</b></span><i>→</i></a>
         <a href="#etapa-4"><span><small>Etapa 4</small><b>Mi vida en Estados Unidos</b></span><i>→</i></a>
        </div>
       </div>
      </section>

      {/* 3 Etapas */}
      <section className="bloque" id="etapas">
       <div className="wrap">
        <p className="eti">Paso a paso</p>
        <h2>Las 4 etapas de <em>tu camino como estudiante</em></h2>
        <p className="intro">Identifica en qué etapa estás antes de comenzar tu proceso.</p>
        <div className="et4">
         <div className="et" id="etapa-1">
          <div className="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/></svg></div>
          <span>Etapa 1</span><h3>Prepárate</h3>
          <p>Para estudiar en Estados Unidos necesitas 2 requisitos: tu pasaporte y un estado de cuenta bancario.</p>
          <div><span className="punto">Reúne tu pasaporte vigente</span><span className="punto">Consigue un estado de cuenta bancario con mínimo $10,000 (depende de la ciudad donde quieras estudiar)</span></div>
          <p className="aster">* ¿Viajas con tu familia? Cada uno necesita su pasaporte, y en tu asesoría gratis te decimos cómo preparar el estado de cuenta para todos.</p>
          <p className="nota">¿Aún no cumples los requisitos? No te preocupes: Udreamms te ayuda con clases de inglés online.</p>
          <a className="vinculo" href="#ingles">Clases de inglés online →</a>
         </div>
         <div className="et" id="etapa-2">
          <div className="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="m9 14 2 2 4-4"/></svg></div>
          <span>Etapa 2</span><h3>Tu visa</h3>
          <p>Ya tienes tu pasaporte y tu estado de cuenta bancario: estás listo para comenzar tu proceso.</p>
          <div><span className="punto">Elegimos contigo tu escuela de inglés</span><span className="punto">Preparamos tu I-20 y tus documentos para la embajada</span><span className="punto">Practicas la entrevista del consulado en español</span></div>
          <a className="vinculo" href="/#evaluacion">Agenda tu asesoría gratis →</a>
         </div>
         <div className="et" id="etapa-3">
          <div className="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg></div>
          <span>Etapa 3</span><h3>Tu llegada</h3>
          <p>Tu visa fue aprobada. Ahora te ayudamos a llegar a Estados Unidos sabiendo qué hacer.</p>
          <div><span className="punto">Te ayudamos a buscar tu vivienda</span><span className="punto">Te recibimos en el aeropuerto</span><span className="punto">Kit de trámites esenciales: licencia de conducir, cuenta bancaria y celular</span></div>
          <p className="nota">Al aprobar tu visa, se desbloquea tu módulo Vida en EE. UU. en tu portal Udreamms, con tu usuario y contraseña. Ahí tienes los trámites esenciales para tus primeros días.</p>
          <a className="vinculo" href="/#planes">Ver el plan Llegada →</a>
         </div>
         <div className="et" id="etapa-4">
          <div className="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/></svg></div>
          <span>Etapa 4</span><h3>Tu vida de estudiante · Próximamente</h3>
          <p>Entras a tu aula virtual Udreamms: una plataforma con contenido para aprovechar al máximo tu etapa de estudiante.</p>
          <div><span className="punto">Videos paso a paso: licencia de conducir, banco y celular</span><span className="punto">Mentoría 1 a 1 en tu primer mes en Estados Unidos</span><span className="punto">Herramientas para una mejor experiencia como estudiante internacional</span></div>
          <p className="nota">Tu portal Udreamms te acompaña para que crezcas y tengas éxito como estudiante internacional en Estados Unidos.</p>
          <a className="vinculo" href="#portal">Conoce el portal →</a>
         </div>
        </div>
       </div>
      </section>

      {/* 4 Portal */}
      <section className="bloque" id="portal">
       <div className="wrap port">
        <div>
         <p className="eti">El portal Udreamms</p>
         <h2>Siempre sabrás <em>qué sigue.</em></h2>
         <p className="intro">En tu portal Udreamms ves en qué etapa vas, qué te falta y todos tus recursos en un solo lugar. Y no termina con la visa: también encontrarás herramientas para tu etapa de estudiante y una comunidad de estudiantes como tú.</p>
         <a className="btn" href="/crear-cuenta">Crea tu cuenta en el portal</a>
        </div>
        <VideoPortal />
       </div>
      </section>

      <Historias />
      <Directores />

      {/* 7 Inglés online */}
      <section className="bloque planes" id="ingles">
       <div className="wrap ingles">
        <div>
         <p className="eti">Inglés online</p>
         <h2>Usa este tiempo <em>a tu favor.</em></h2>
         <p className="intro">Mientras reúnes tu pasaporte y tu estado de cuenta, avanza con nuestro programa de inglés online con una escuela aliada en Nueva York. Llegarás a Estados Unidos con ventaja.</p>
         <ul><li>Profesores de una escuela en Nueva York</li><li>Desde tu casa, a tu ritmo</li><li>Primera clase gratis de 3 horas para conocer la dinámica</li></ul>
         <p className="sub2">Habla con un agente y pide tu primera clase gratis.</p>
        </div>
        <FormularioIngles />
       </div>
      </section>

      {/* 8 Cierre */}
      <section className="bloque" id="agenda">
       <div className="wrap">
        <div className="cierre2">
         <h2>¿Ya cumples los requisitos? <em>Empecemos.</em></h2>
         <p>Agenda tu asesoría gratis de 25 minutos. Revisamos tu perfil y te decimos con honestidad si estás listo para aplicar.</p>
         <a className="btn blanco-b" href="/#evaluacion">Agenda tu asesoría gratis</a>
        </div>
       </div>
      </section>

      <Pie pagina="visa" />

      <Flota destino="/#evaluacion" />
    </div>
  );
}
