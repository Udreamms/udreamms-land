import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { getStripeClient } from "@/backend/payments/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Descarga del libro desde la página de gracias: solo con una sesión de Stripe pagada que incluya el libro. */
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("session_id") || "";
  const stripe = getStripeClient();
  if (!stripe || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(id)) return NextResponse.json({ error: "Enlace no válido" }, { status: 400 });
  try {
    const s = await stripe.checkout.sessions.retrieve(id);
    const items = String(s.metadata?.item_ids || "").split(",");
    if (s.payment_status !== "paid" || !items.includes("libro-2027")) return NextResponse.json({ error: "Pago no encontrado" }, { status: 403 });
  } catch {
    return NextResponse.json({ error: "Pago no encontrado" }, { status: 403 });
  }
  const pdf = await readFile(path.join(process.cwd(), "privado", "libro-visa-de-estudiante.pdf"));
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Udreamms-libro-visa-de-estudiante.pdf"',
      "Cache-Control": "private, no-store",
    },
  });
}
