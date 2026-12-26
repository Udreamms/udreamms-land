import { NextRequest, NextResponse } from 'next/server';
import { esSesionStaff } from './sesion';

/** Devuelve una respuesta 401 si quien llama no tiene la sesión del equipo; si la tiene, null. */
export function exigirStaff(req: NextRequest): NextResponse | null {
  if (esSesionStaff(req)) return null;
  return NextResponse.json({ error: 'Sesión del equipo requerida' }, { status: 401 });
}
