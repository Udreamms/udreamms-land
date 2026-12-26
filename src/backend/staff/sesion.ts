import type { NextRequest, NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'crypto';

/**
 * Sesión del panel del equipo (/staff), revisada en el servidor.
 *
 * La contraseña vive solo en la variable de entorno STAFF_CLAVE (Vercel, tipo secreto).
 * Al entrar, el servidor la compara y deja una cookie httpOnly firmada que el navegador
 * no puede leer ni fabricar. Cambiar STAFF_CLAVE cierra todas las sesiones abiertas.
 * Sin STAFF_CLAVE nadie puede entrar al panel (queda cerrado, no abierto).
 */
export const COOKIE_STAFF = 'udreamms_staff';
const DURACION_SEG = 12 * 60 * 60; // 12 horas

function clave(): string {
  return process.env.STAFF_CLAVE || '';
}

function iguales(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

function firmar(vence: number): string {
  return createHmac('sha256', clave()).update(`staff:${vence}`).digest('base64url');
}

export function claveCorrecta(recibida: unknown): boolean {
  const esperada = clave();
  return Boolean(esperada) && typeof recibida === 'string' && iguales(recibida, esperada);
}

export function ponerSesion(res: NextResponse): void {
  const vence = Math.floor(Date.now() / 1000) + DURACION_SEG;
  res.cookies.set(COOKIE_STAFF, `${vence}.${firmar(vence)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: DURACION_SEG,
  });
}

export function quitarSesion(res: NextResponse): void {
  res.cookies.set(COOKIE_STAFF, '', { httpOnly: true, path: '/', maxAge: 0 });
}

export function esSesionStaff(req: NextRequest): boolean {
  if (!clave()) return false;
  const valor = req.cookies.get(COOKIE_STAFF)?.value || '';
  const [venceTxt, firma] = valor.split('.');
  const vence = Number(venceTxt);
  if (!firma || !Number.isFinite(vence) || vence < Date.now() / 1000) return false;
  return iguales(firma, firmar(vence));
}
