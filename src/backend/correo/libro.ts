/**
 * Correo al comprador del libro, con Resend (https://resend.com), por su API directa.
 * Apagado mientras no exista RESEND_API_KEY. Nunca lanza errores: un fallo del correo no debe hacer fallar el webhook.
 * El remitente se cambia con RESEND_FROM (por defecto "Udreamms <hola@udreamms.com>", que exige el dominio verificado en Resend).
 */
export async function enviarCorreoLibro(opc: { para: string; origen: string; idPago: string; conSimulaciones: boolean }) {
  const clave = process.env.RESEND_API_KEY;
  if (!clave || !opc.para.includes("@")) return { enviado: false, motivo: clave ? "sin correo" : "sin RESEND_API_KEY" };
  const entrar = `${opc.origen}/crear-cuenta?next=${encodeURIComponent("/portal/libro")}`;
  const simulaciones = opc.conSimulaciones
    ? `<p style="margin:0 0 16px">Agregaste las 3 simulaciones de entrevista en vivo, 1 a 1. Te escribimos por WhatsApp para coordinarlas. Te recomendamos hacerlas cuando ya tengas la fecha de tu entrevista.</p>`
    : "";
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#FBF6F4;font-family:Inter,Helvetica,Arial,sans-serif;color:#2A1418">
<div style="max-width:560px;margin:0 auto;padding:32px 24px">
  <p style="margin:0 0 24px;font-size:15px;letter-spacing:4px;font-weight:600;color:#4A111D">UDREAMMS</p>
  <h1 style="margin:0 0 16px;font-size:28px;font-weight:500;line-height:1.2">Tu libro ya es tuyo.</h1>
  <p style="margin:0 0 16px;font-size:16px;line-height:1.55">Gracias por tu compra. Tu libro <em>Cómo obtener tu visa de estudiante en 30 días</em> te espera en el portal Udreamms, en Mi libro digital.</p>
  <p style="margin:0 0 24px;font-size:16px;line-height:1.55">Crea tu cuenta con este mismo correo (o entra, si ya la tienes) y lo verás ahí, siempre a mano.</p>
  <p style="margin:0 0 28px"><a href="${entrar}" style="display:inline-block;background:#4A111D;color:#FBF6F4;text-decoration:none;font-weight:600;font-size:16px;padding:15px 26px;border-radius:999px">Abrir mi libro</a></p>
  <div style="font-size:15px;line-height:1.55;color:#5A4448">${simulaciones}<p style="margin:0">Si tienes cualquier duda, escríbenos por WhatsApp al +1 385 416 2224 o a services@udreamms.com.</p></div>
  <p style="margin:32px 0 0;font-size:12px;line-height:1.6;color:#8A7378">Udreamms es una agencia privada de asesoría educativa. No es una entidad del gobierno de Estados Unidos ni de ningún consulado. La decisión final sobre tu visa siempre es del cónsul.</p>
</div></body></html>`;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json", "Idempotency-Key": `libro-${opc.idPago}` },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "Udreamms <hola@udreamms.com>",
        to: [opc.para],
        subject: "Tu libro digital Udreamms ya es tuyo",
        html,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) console.error("[Correo libro] Resend respondió", r.status, await r.text().catch(() => ""));
    return { enviado: r.ok };
  } catch (e) {
    console.error("[Correo libro] No se pudo enviar:", e);
    return { enviado: false };
  }
}
