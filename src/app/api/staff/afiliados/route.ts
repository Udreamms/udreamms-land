import { NextRequest, NextResponse } from "next/server";
import { db } from "@/backend/firebase/admin";
import { esEquipo, quienDe } from "@/backend/staff/autorizar";
import { COL, comisionesDe, estadoVisible, resumir, type Comision } from "@/backend/afiliados/comisiones";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Afiliados para el panel del equipo. Pide la llave del equipo en el servidor (x-staff-clave = STAFF_CLAVE).
 *
 * GET               → { totales, afiliados: [...] }  una fila por persona con código
 * GET ?uid=<uid>    → { afiliado, comisiones, pagos, solicitudes, historial }
 * POST { accion, uid, ... }
 *   "pagar"    { metodo, referencia, fecha? }  todo lo disponible pasa a pagado (el equipo ya pagó por PayPal o banco)
 *   "pausar"   { pausado: boolean, nota? }     deja de sumar comisiones nuevas
 *   "ajustar"  { monto, nota }                 suma o resta un monto (disponible al momento)
 *   "especial" { comisionEspecial: { hazlo_tu?, esencial?, llegada? } | null }  montos propios para un socio
 *   "nota"     { nota }
 * Nunca se envía dinero desde aquí.
 */

const noAutorizado = () => NextResponse.json({ error: "No autorizado" }, { status: 401 });

export async function GET(req: NextRequest) {
  if (!esEquipo(req)) return noAutorizado();
  if (!db) return NextResponse.json({ error: "Firebase no configurado" }, { status: 500 });
  const uid = req.nextUrl.searchParams.get("uid");
  if (uid) return NextResponse.json(await detalle(uid));

  const [codigos, comisiones, controles, solicitudes, invitados] = await Promise.all([
    db.collection("referral_codes").limit(5000).get(),
    db.collection(COL("comisiones")).limit(10000).get(),
    db.collection(COL("afiliados")).limit(5000).get(),
    db.collection(COL("solicitudes_pago_afiliados")).where("estado", "==", "pendiente").limit(1000).get(),
    db.collection("users").where("referredBy", ">=", "").limit(10000).select("referredBy").get(),
  ]);

  const porUid = new Map<string, Comision[]>();
  comisiones.docs.forEach((d) => {
    const c = d.data() as Comision;
    porUid.set(c.afiliadoUid, [...(porUid.get(c.afiliadoUid) || []), c]);
  });
  const invitadosPorCodigo = new Map<string, number>();
  invitados.docs.forEach((d) => {
    const c = String(d.get("referredBy") || "");
    if (c) invitadosPorCodigo.set(c, (invitadosPorCodigo.get(c) || 0) + 1);
  });
  const control = new Map(controles.docs.map((d) => [d.id, d.data()]));
  const pidePago = new Map(solicitudes.docs.map((d) => [String(d.get("afiliadoUid")), d.data()]));

  // Solo personas con al menos un invitado, una comisión o una solicitud (el resto solo abrió su enlace).
  const filas = codigos.docs
    .map((d) => ({ codigo: d.id, uid: String(d.get("uid") || "") }))
    .filter((f) => f.uid && (invitadosPorCodigo.get(f.codigo) || porUid.has(f.uid) || pidePago.has(f.uid)));

  const usuarios = await Promise.all(
    filas.map((f) => db!.collection("users").doc(f.uid).get()),
  );
  const ahora = Date.now();
  const afiliados = filas.map((f, i) => {
    const u = usuarios[i].data() || {};
    const r = resumir(porUid.get(f.uid) || [], ahora);
    const c = control.get(f.uid) || {};
    const s = pidePago.get(f.uid);
    return {
      uid: f.uid,
      codigo: f.codigo,
      nombre: u.displayName || "",
      email: u.email || "",
      whatsapp: u.phone || u.phoneNumber || u.whatsapp || "",
      invitados: invitadosPorCodigo.get(f.codigo) || 0,
      compraron: r.ventas,
      enEspera: r.enEspera,
      disponible: r.disponible,
      pagado: r.pagado,
      ultimoPago: c.ultimoPago || null,
      cobraPor: c.metodoPago || "",
      datosPago: c.datosPago || "",
      pausado: Boolean(c.pausado),
      comisionEspecial: c.comisionEspecial || null,
      premioVida: r.hazloTu >= 3,
      solicitudPendiente: s ? { monto: s.monto, metodo: s.metodo, creadaEn: s.creadaEn } : null,
    };
  });
  afiliados.sort((a, b) => Number(Boolean(b.solicitudPendiente)) - Number(Boolean(a.solicitudPendiente)) || b.disponible - a.disponible || b.compraron - a.compraron);

  const totales = afiliados.reduce(
    (t, a) => ({
      enEspera: t.enEspera + a.enEspera,
      disponible: t.disponible + Math.max(0, a.disponible),
      pagado: t.pagado + a.pagado,
      solicitudes: t.solicitudes + (a.solicitudPendiente ? 1 : 0),
    }),
    { enEspera: 0, disponible: 0, pagado: 0, solicitudes: 0 },
  );
  return NextResponse.json({ totales, afiliados });
}

async function detalle(uid: string) {
  const base = db!;
  const [u, c, comisiones, pagos, solicitudes, historial] = await Promise.all([
    base.collection("users").doc(uid).get(),
    base.collection(COL("afiliados")).doc(uid).get(),
    comisionesDe(uid),
    base.collection(COL("pagos_afiliados")).where("afiliadoUid", "==", uid).limit(200).get(),
    base.collection(COL("solicitudes_pago_afiliados")).where("afiliadoUid", "==", uid).limit(200).get(),
    base.collection(COL("afiliados")).doc(uid).collection("historial").limit(200).get(),
  ]);
  const user = u.data() || {};
  const ahora = Date.now();
  const porFecha = (campo: string) => (a: any, b: any) => String(b[campo] || "").localeCompare(String(a[campo] || ""));
  return {
    afiliado: {
      uid,
      codigo: user.referralCode || "",
      nombre: user.displayName || "",
      email: user.email || "",
      ...(c.data() || {}),
      resumen: resumir(comisiones, ahora),
    },
    comisiones: comisiones.map((x) => ({ ...x, estadoVisible: estadoVisible(x, ahora) })),
    pagos: pagos.docs.map((d) => ({ id: d.id, ...d.data() })).sort(porFecha("fecha")),
    solicitudes: solicitudes.docs.map((d) => ({ id: d.id, ...d.data() })).sort(porFecha("creadaEn")),
    historial: historial.docs.map((d) => d.data()).sort(porFecha("fecha")),
  };
}

export async function POST(req: NextRequest) {
  if (!esEquipo(req)) return noAutorizado();
  if (!db) return NextResponse.json({ error: "Firebase no configurado" }, { status: 500 });
  const base = db;
  const body = await req.json().catch(() => ({}));
  const uid = String(body?.uid || "");
  if (!uid) return NextResponse.json({ error: "Falta uid" }, { status: 400 });
  const quien = quienDe(req);
  const ahora = new Date().toISOString();
  const ref = base.collection(COL("afiliados")).doc(uid);
  const anotar = (accion: string, detalle: Record<string, unknown>) =>
    ref.collection("historial").add({ accion, ...detalle, hechoPor: quien, fecha: ahora });

  switch (body.accion) {
    case "pagar": {
      const metodo = String(body.metodo || "").slice(0, 60);
      const referencia = String(body.referencia || "").slice(0, 120);
      if (!metodo) return NextResponse.json({ error: "Falta el método" }, { status: 400 });
      const resultado = await base.runTransaction(async (tx) => {
        const q = await tx.get(base.collection(COL("comisiones")).where("afiliadoUid", "==", uid).where("estado", "==", "en_espera"));
        const listas = q.docs.filter((d) => estadoVisible(d.data() as Comision) === "disponible");
        const monto = listas.reduce((t, d) => t + Number(d.get("monto") || 0), 0);
        if (monto <= 0) return { monto: 0, pagoId: "" };
        const pago = base.collection(COL("pagos_afiliados")).doc();
        tx.set(pago, {
          afiliadoUid: uid,
          monto,
          metodo,
          referencia,
          fecha: String(body.fecha || ahora),
          comisiones: listas.map((d) => d.id),
          hechoPor: quien,
          creadoEn: ahora,
        });
        listas.forEach((d) => tx.update(d.ref, { estado: "pagada", pagoId: pago.id, pagadaEn: ahora }));
        tx.set(ref, { ultimoPago: { monto, fecha: String(body.fecha || ahora), metodo } }, { merge: true });
        return { monto, pagoId: pago.id };
      });
      if (!resultado.monto) return NextResponse.json({ error: "No hay nada disponible para pagar" }, { status: 400 });
      const abiertas = await base.collection(COL("solicitudes_pago_afiliados")).where("afiliadoUid", "==", uid).where("estado", "==", "pendiente").get();
      await Promise.all(abiertas.docs.map((d) => d.ref.update({ estado: "atendida", pagoId: resultado.pagoId, atendidaEn: ahora })));
      await anotar("pagar", { monto: resultado.monto, metodo, referencia, pagoId: resultado.pagoId });
      return NextResponse.json({ ok: true, ...resultado });
    }
    case "pausar": {
      const pausado = Boolean(body.pausado);
      await ref.set({ pausado }, { merge: true });
      await anotar(pausado ? "pausar" : "reactivar", { nota: String(body.nota || "").slice(0, 300) });
      return NextResponse.json({ ok: true, pausado });
    }
    case "ajustar": {
      const monto = Math.round(Number(body.monto) * 100) / 100;
      const nota = String(body.nota || "").slice(0, 300);
      if (!Number.isFinite(monto) || monto === 0 || !nota) return NextResponse.json({ error: "Falta el monto o la nota" }, { status: 400 });
      const user = (await base.collection("users").doc(uid).get()).data() || {};
      const doc = base.collection(COL("comisiones")).doc();
      await doc.set({
        id: doc.id,
        tipo: "ajuste",
        afiliadoUid: uid,
        codigo: user.referralCode || "",
        monto,
        estado: "en_espera",
        creadaEn: ahora,
        disponibleDesde: ahora,
        nota,
        hechoPor: quien,
      } satisfies Comision);
      await anotar("ajustar", { monto, nota });
      return NextResponse.json({ ok: true, id: doc.id });
    }
    case "especial": {
      const e = body.comisionEspecial;
      let valor: Record<string, number> | null = null;
      if (e && typeof e === "object") {
        valor = {};
        for (const k of ["hazlo_tu", "esencial", "llegada"]) {
          const n = Number(e[k]);
          if (e[k] !== undefined && e[k] !== "" && Number.isFinite(n) && n >= 0) valor[k] = n;
        }
      }
      await ref.set({ comisionEspecial: valor && Object.keys(valor).length ? valor : null }, { merge: true });
      await anotar("especial", { comisionEspecial: valor });
      return NextResponse.json({ ok: true, comisionEspecial: valor });
    }
    case "nota": {
      const nota = String(body.nota || "").slice(0, 1000);
      await ref.set({ nota }, { merge: true });
      await anotar("nota", { nota });
      return NextResponse.json({ ok: true });
    }
    default:
      return NextResponse.json({ error: "Acción desconocida" }, { status: 400 });
  }
}
