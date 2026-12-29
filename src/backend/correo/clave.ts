/**
 * Correo "Crea tu nueva contraseña" enviado por Resend, con enlace a nuestra página /nueva-clave.
 * No toca la plantilla ni la URL de acción de Firebase (las usa el sitio actual): el enlace
 * se genera con el SDK de administración y solo se toma su código.
 */
export async function enviarCorreoClave(opc: { para: string; enlace: string }) {
  const clave = process.env.RESEND_API_KEY;
  if (!clave) return { enviado: false };
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#FBF6F4;font-family:Inter,Helvetica,Arial,sans-serif;color:#2A1418">
<div style="max-width:560px;margin:0 auto;padding:32px 24px">
  <p style="margin:0 0 24px;font-size:15px;letter-spacing:4px;font-weight:600;color:#4A111D">UDREAMMS</p>
  <h1 style="margin:0 0 16px;font-size:28px;font-weight:500;line-height:1.2">Crea tu nueva contraseña</h1>
  <p style="margin:0 0 24px;font-size:16px;line-height:1.55">Recibimos una solicitud para cambiar la contraseña de tu cuenta Udreamms. Toca el botón para elegir una nueva.</p>
  <p style="margin:0 0 28px"><a href="${opc.enlace}" style="display:inline-block;background:#4A111D;color:#FBF6F4;text-decoration:none;font-weight:600;font-size:16px;padding:15px 26px;border-radius:999px">Crear nueva contraseña</a></p>
  <p style="margin:0;font-size:15px;line-height:1.55;color:#5A4448">El enlace vence en 1 hora. Si no lo pediste, ignora este correo: tu contraseña no cambia.</p>
</div></body></html>`;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "Udreamms <hola@udreamms.com>",
        to: [opc.para],
        subject: "Crea tu nueva contraseña de Udreamms",
        html,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) console.error("[Correo clave] Resend respondió", r.status, await r.text().catch(() => ""));
    return { enviado: r.ok };
  } catch (e) {
    console.error("[Correo clave] No se pudo enviar:", e);
    return { enviado: false };
  }
}
