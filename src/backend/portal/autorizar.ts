import type { NextRequest } from 'next/server';
import { admin } from '@/backend/firebase/admin';
import { esSesionStaff } from '@/backend/staff/sesion';

export type Quien =
  | { tipo: 'staff' }
  | { tipo: 'cliente'; uid: string; email: string };

/**
 * Quién hace la petición: el equipo (cookie de /staff) o un cliente con sesión de
 * Firebase (cabecera Authorization: Bearer <token>). Si no es ninguno, null.
 */
export async function quienLlama(req: NextRequest): Promise<Quien | null> {
  if (esSesionStaff(req)) return { tipo: 'staff' };
  const cabecera = req.headers.get('authorization') || '';
  const token = cabecera.startsWith('Bearer ') ? cabecera.slice(7) : '';
  if (!token || !admin.apps.length) return null;
  try {
    const d = await admin.auth().verifyIdToken(token);
    if (!d.email) return null;
    return { tipo: 'cliente', uid: d.uid, email: d.email.trim().toLowerCase() };
  } catch {
    return null;
  }
}

/** true si es el equipo, o si es el cliente dueño de ese correo. */
export function puedeVerCorreo(quien: Quien | null, email: string | null | undefined): boolean {
  if (!quien) return false;
  if (quien.tipo === 'staff') return true;
  return Boolean(email) && quien.email === String(email).trim().toLowerCase();
}
