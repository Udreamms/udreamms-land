/** Correo a quien compra Hazlo tú (Resend). Apagado sin RESEND_API_KEY y nunca lanza errores. */
export async function enviarCorreoHazloTu(opc: { para: string; origen: string; idPago: string }) {
  const clave = process.env.RESEND_API_KEY;
  if (!clave || !opc.para.includes("@")) return { enviado: false };
  const entrar = `${opc.origen}/crear-cuenta?next=${encodeURIComponent("/portal/programas/proceso-de-visa")}`;
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#FBF6F4;font-family:Inter,Helvetica,Arial,sans-serif;color:#2A1418">
<div style="max-width:560px;margin:0 auto;padding:32px 24px">
  <p style="margin:0 0 24px;font-size:15px;letter-spacing:4px;font-weight:600;color:#4A111D">UDREAMMS</p>
  <h1 style="margin:0 0 16px;font-size:28px;font-weight:500;line-height:1.2">Ya tienes Hazlo tú.</h1>
  <p style="margin:0 0 16px;font-size:16px;line-height:1.55">Gracias por tu compra. Tus 8 lecciones en video y tu libro digital de regalo te esperan en tu portal Udreamms.</p>
  <p style="margin:0 0 24px;font-size:16px;line-height:1.55">Crea tu cuenta con este mismo correo (o entra, si ya la tienes) y empieza por la primera lección.</p>
  <p style="margin:0 0 28px"><a href="${entrar}" style="display:inline-block;background:#4A111D;color:#FBF6F4;text-decoration:none;font-weight:600;font-size:16px;padding:15px 26px;border-radius:999px">Entrar a mi portal</a></p>
  <p style="margin:0;font-size:15px;line-height:1.55;color:#5A4448">Si tienes cualquier duda, escríbenos por WhatsApp al +1 385 416 2224 o a services@udreamms.com.</p>
  <p style="margin:32px 0 0;font-size:12px;line-height:1.6;color:#8A7378">Udreamms es una agencia privada de asesoría educativa. No es una entidad del gobierno de Estados Unidos ni de ningún consulado. La decisión final sobre tu visa siempre es del cónsul.</p>
</div></body></html>`;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json", "Idempotency-Key": `hazlotu-${opc.idPago}` },
      body: JSON.stringify({ from: process.env.RESEND_FROM || "Udreamms <hola@udreamms.com>", to: [opc.para], subject: "Ya tienes Hazlo tú: tu portal Udreamms te espera", html }),
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) console.error("[Correo Hazlo tú] Resend respondió", r.status, await r.text().catch(() => ""));
    return { enviado: r.ok };
  } catch (e) {
    console.error("[Correo Hazlo tú] No se pudo enviar:", e);
    return { enviado: false };
  }
}
