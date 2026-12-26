import { NextRequest, NextResponse } from "next/server";
import { accesoDe, sesionDe } from "@/backend/portal/acceso";

export const dynamic = "force-dynamic";

/** { proceso, programa, libro }: qué secciones del portal abre el plan del estudiante. */
export async function GET(req: NextRequest) {
  const s = await sesionDe(req);
  if (!s) return NextResponse.json({ error: "Sin sesión" }, { status: 401 });
  return NextResponse.json(await accesoDe(s.uid, s.email), { headers: { "Cache-Control": "private, no-store" } });
}
