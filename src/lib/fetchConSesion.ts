import { auth } from '@/lib/firebase';

/**
 * fetch() que agrega la sesión del cliente (token de Firebase) para que el servidor
 * sepa quién es y le muestre solo lo suyo. Si no hay sesión, se envía sin token.
 */
export async function fetchConSesion(input: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers || {});
  const usuario = auth.currentUser;
  if (usuario) {
    try {
      headers.set('Authorization', `Bearer ${await usuario.getIdToken()}`);
    } catch {
      /* sin token: el servidor responderá 401 */
    }
  }
  return fetch(input, { ...init, headers });
}
