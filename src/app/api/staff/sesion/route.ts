import { NextRequest, NextResponse } from 'next/server';
import { claveCorrecta, esSesionStaff, ponerSesion, quitarSesion } from '@/backend/staff/sesion';

// Entrar al panel del equipo: la contraseña se compara aquí, en el servidor.
export async function POST(req: NextRequest) {
  const { clave } = await req.json().catch(() => ({ clave: '' }));
  if (!claveCorrecta(clave)) {
    // Pequeña espera para frenar a quien prueba contraseñas una tras otra.
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  ponerSesion(res);
  return res;
}

// ¿Sigue abierta la sesión? (el panel lo pregunta al cargar)
export async function GET(req: NextRequest) {
  return NextResponse.json({ ok: esSesionStaff(req) });
}

// Salir
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  quitarSesion(res);
  return res;
}
