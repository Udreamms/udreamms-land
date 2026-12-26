import { db } from "@/backend/firebase/admin";
import { PURCHASE_FIELD_BY_ITEM } from "@/backend/payments/unlock-purchase";

/**
 * Afiliados (Recomienda y gana).
 *
 * Colecciones nuevas (solo las escribe el servidor; el navegador no puede leerlas):
 * - comisiones/{id}: una por venta que llegó con un enlace, o un ajuste del equipo.
 *     tipo "venta" | "ajuste" · afiliadoUid · codigo · monto (USD, negativo si se descuenta)
 *     estado "en_espera" | "cancelada" | "pagada" ("disponible" se calcula: en_espera y pasaron los días de espera)
 *     creadaEn · disponibleDesde · comprador{uid,email,nombre} · plan · campo · stripeSession · paymentIntent
 *     reembolsadaEn? · pagoId? · nota? · hechoPor?
 * - afiliados/{uid}: lo que controla el equipo: pausado, comisionEspecial {hazlo_tu, esencial, llegada}, nota.
 * - pagos_afiliados/{id}: cada pago que el equipo hizo: afiliadoUid, monto, metodo, referencia, fecha, comisiones[], hechoPor.
 * - solicitudes_pago_afiliados/{id}: "Solicitar mi pago" desde el portal: afiliadoUid, monto, metodo, datos, estado "pendiente" | "atendida".
 *
 * Nunca se envía dinero: el equipo paga por PayPal o banco y lo marca como pagado.
 */

export const DIAS_ESPERA = 7;

/**
 * Firestore es el mismo para udreamms.com y la vista previa. Para que las ventas de prueba no se mezclen con las reales,
 * fuera de producción (y para todo pago de prueba de Stripe) se usan las mismas colecciones con "_prueba" al final.
 */
export const enPrueba = () => process.env.VERCEL_ENV !== "production";
type Coleccion = "comisiones" | "afiliados" | "pagos_afiliados" | "solicitudes_pago_afiliados";
export const COL = (nombre: Coleccion, prueba = enPrueba()) => (prueba ? `${nombre}_prueba` : nombre);

/** Lo que gana quien recomienda, por plan comprado (campo purchased_* que abre la compra). El libro no da comisión. */
export const REGLAS: { campo: string; clave: "hazlo_tu" | "esencial" | "llegada"; plan: string; monto: number }[] = [
  { campo: "purchased_plan_llegada", clave: "llegada", plan: "Plan Llegada", monto: 50 },
  { campo: "purchased_plan_esencial", clave: "esencial", plan: "Plan Esencial", monto: 50 },
  { campo: "purchased_plan_hazlo_tu", clave: "hazlo_tu", plan: "Programa Hazlo tú", monto: 10 },
];

export type EstadoVisible = "en_espera" | "disponible" | "pagada" | "cancelada";

export type Comision = {
  id: string;
  tipo: "venta" | "ajuste";
  afiliadoUid: string;
  codigo: string;
  monto: number;
  estado: "en_espera" | "cancelada" | "pagada";
  creadaEn: string;
  disponibleDesde: string;
  comprador?: { uid?: string; email?: string; nombre?: string };
  plan?: string;
  campo?: string;
  stripeSession?: string;
  paymentIntent?: string;
  reembolsadaEn?: string;
  pagoId?: string;
  nota?: string;
  hechoPor?: string;
};

export function estadoVisible(c: Pick<Comision, "estado" | "disponibleDesde">, ahora = Date.now()): EstadoVisible {
  if (c.estado !== "en_espera") return c.estado;
  return new Date(c.disponibleDesde).getTime() <= ahora ? "disponible" : "en_espera";
}

const iso = (ms = Date.now()) => new Date(ms).toISOString();
const limpiarCodigo = (s: unknown) => String(s || "").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 40);

async function uidDelCodigo(codigo: string): Promise<string> {
  if (!db || !codigo) return "";
  const d = await db.collection("referral_codes").doc(codigo).get();
  return d.exists ? String(d.data()?.uid || "") : "";
}

async function compradorDe(userId: string, email: string): Promise<(Record<string, any> & { uid: string }) | null> {
  if (!db) return null;
  if (userId) {
    const d = await db.collection("users").doc(userId).get();
    if (d.exists) return { uid: d.id, ...(d.data() as Record<string, any>) };
  }
  if (email) {
    const q = await db.collection("users").where("email", "==", email.toLowerCase()).limit(1).get();
    if (!q.empty) return { uid: q.docs[0].id, ...(q.docs[0].data() as Record<string, any>) };
  }
  return null;
}

/**
 * Se llama cuando Stripe confirma un pago (checkout.session.completed) y desde el respaldo que trae compras de Stripe.
 * Crea la comisión "en espera" si la compra llegó con un enlace. Se puede llamar varias veces con el mismo pago:
 * el id de la comisión es el id del pago, así que no se duplica.
 */
export async function registrarCompraAfiliado(p: {
  stripeSession: string;
  paymentIntent?: string;
  userId?: string;
  email?: string;
  itemIds: string[];
  /** Código que vino en el pago (metadata.referido), por si el comprador no tiene cuenta. */
  codigoEnPago?: string;
  /** Fecha del pago (ms); por defecto, ahora. */
  fecha?: number;
  /** true si es un pago de prueba de Stripe (livemode false). */
  prueba?: boolean;
}): Promise<Comision | null> {
  const prueba = p.prueba ?? enPrueba();
  if (!db || !p.stripeSession) return null;
  const campos = new Set(p.itemIds.map((i) => PURCHASE_FIELD_BY_ITEM[i] || i));
  const regla = REGLAS.find((r) => campos.has(r.campo));
  if (!regla) return null;

  const email = (p.email || "").toLowerCase();
  const comprador = await compradorDe(p.userId || "", email);
  const codigo = limpiarCodigo(comprador?.referredBy || p.codigoEnPago);
  if (!codigo) return null;
  const afiliadoUid = await uidDelCodigo(codigo);
  if (!afiliadoUid) return null;

  // Nadie gana con su propio enlace.
  const afiliado = (await db.collection("users").doc(afiliadoUid).get()).data() || {};
  if (afiliadoUid === comprador?.uid) return null;
  if (email && String(afiliado.email || "").toLowerCase() === email) return null;

  const control = (await db.collection(COL("afiliados", prueba)).doc(afiliadoUid).get()).data() || {};
  if (control.pausado) return null;
  // Un socio puede tener otro monto (comisión especial, la pone el equipo).
  const especial = control.comisionEspecial?.[regla.clave];
  const monto = typeof especial === "number" && especial >= 0 ? especial : regla.monto;
  if (monto <= 0) return null;

  const fecha = p.fecha || Date.now();
  const id = `venta_${p.stripeSession}`;
  const c: Comision = {
    id,
    tipo: "venta",
    afiliadoUid,
    codigo,
    monto,
    estado: "en_espera",
    creadaEn: iso(fecha),
    disponibleDesde: iso(fecha + DIAS_ESPERA * 864e5),
    comprador: { uid: comprador?.uid || "", email, nombre: String(comprador?.displayName || "") },
    plan: regla.plan,
    campo: regla.campo,
    stripeSession: p.stripeSession,
    ...(p.paymentIntent ? { paymentIntent: p.paymentIntent } : {}),
  };
  try {
    await db.collection(COL("comisiones", prueba)).doc(id).create(c);
  } catch {
    return null; // ya estaba registrada
  }
  return c;
}

/**
 * Se llama cuando Stripe avisa un reembolso (charge.refunded) con el payment_intent del pago.
 * Si la comisión no se había pagado, se cancela. Si ya se pagó, se crea un ajuste "a descontar" del próximo pago.
 * Un reembolso parcial no cambia nada solo: lo decide el equipo con un ajuste.
 */
export async function registrarReembolsoAfiliado(p: { paymentIntent?: string; stripeSession?: string; total: boolean; prueba?: boolean }) {
  if (!db || !p.total) return null;
  const prueba = p.prueba ?? enPrueba();
  let doc: FirebaseFirestore.DocumentSnapshot | null = null;
  if (p.stripeSession) {
    const d = await db.collection(COL("comisiones", prueba)).doc(`venta_${p.stripeSession}`).get();
    if (d.exists) doc = d;
  }
  if (!doc && p.paymentIntent) {
    const q = await db.collection(COL("comisiones", prueba)).where("paymentIntent", "==", p.paymentIntent).limit(1).get();
    if (!q.empty) doc = q.docs[0];
  }
  if (!doc) return null;
  const c = doc.data() as Comision;
  if (c.reembolsadaEn) return c;
  const ahora = iso();
  if (c.estado === "pagada") {
    await doc.ref.update({ reembolsadaEn: ahora });
    await db.collection(COL("comisiones", prueba)).doc(`descuento_${doc.id}`).set({
      id: `descuento_${doc.id}`,
      tipo: "ajuste",
      afiliadoUid: c.afiliadoUid,
      codigo: c.codigo,
      monto: -Math.abs(c.monto),
      estado: "en_espera",
      creadaEn: ahora,
      disponibleDesde: ahora,
      nota: `A descontar: reembolso de ${c.plan || "una compra"} ya pagada`,
      hechoPor: "Stripe",
    } satisfies Comision);
  } else {
    await doc.ref.update({ estado: "cancelada", reembolsadaEn: ahora });
  }
  return c;
}

export function resumir(lista: Comision[], ahora = Date.now()) {
  const r = { enEspera: 0, disponible: 0, pagado: 0, cancelado: 0, ventas: 0, hazloTu: 0 };
  for (const c of lista) {
    const e = estadoVisible(c, ahora);
    if (e === "en_espera") r.enEspera += c.monto;
    else if (e === "disponible") r.disponible += c.monto;
    else if (e === "pagada") r.pagado += c.monto;
    else r.cancelado += c.monto;
    if (c.tipo === "venta" && e !== "cancelada") {
      r.ventas += 1;
      if (c.campo === "purchased_plan_hazlo_tu") r.hazloTu += 1;
    }
  }
  return r;
}

export async function comisionesDe(afiliadoUid: string, prueba = enPrueba()): Promise<Comision[]> {
  if (!db) return [];
  const q = await db.collection(COL("comisiones", prueba)).where("afiliadoUid", "==", afiliadoUid).limit(500).get();
  return q.docs.map((d) => d.data() as Comision).sort((a, b) => b.creadaEn.localeCompare(a.creadaEn));
}
