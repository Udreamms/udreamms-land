"use client";

import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  updateProfile,
  type User,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";

// Firebase se carga solo al usarlo, así la página se muestra aunque el servidor no tenga las claves.
const firebase = () => import("@/lib/firebase");

/**
 * Cuenta del estudiante (crear cuenta, entrar, recuperar contraseña).
 * Usa el mismo Firebase Auth y el mismo perfil `users/{uid}` que la plataforma anterior,
 * así las cuentas que ya existen siguen funcionando.
 */

const MENSAJES: Record<string, string> = {
  "auth/email-already-in-use": "Este correo ya tiene una cuenta. Entra con tu contraseña.",
  "auth/invalid-email": "Revisa tu correo.",
  "auth/weak-password": "La contraseña debe tener mínimo 8 caracteres.",
  "auth/invalid-credential": "Correo o contraseña incorrectos.",
  "auth/wrong-password": "Correo o contraseña incorrectos.",
  "auth/user-not-found": "Correo o contraseña incorrectos.",
  "auth/too-many-requests": "Hiciste muchos intentos. Espera unos minutos y vuelve a intentarlo.",
  "auth/network-request-failed": "No hay conexión. Revisa tu internet.",
};

export function mensajeError(e: any): string {
  return MENSAJES[e?.code] || "No pudimos completar esto. Inténtalo de nuevo.";
}

async function sincronizarPerfil(user: User) {
  const { db } = await firebase();
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  const datos = {
    uid: user.uid,
    email: (user.email || "").trim().toLowerCase(),
    displayName: user.displayName || "",
    photoURL: user.photoURL || "",
    lastLogin: serverTimestamp(),
  };
  if (!snap.exists()) {
    const { codigoReferido } = await import("./embudo");
    const referidoPor = codigoReferido();
    await setDoc(ref, { ...datos, role: "client", createdAt: serverTimestamp(), ...(referidoPor ? { referredBy: referidoPor } : {}) });
  } else {
    await updateDoc(ref, datos);
  }
  // Compras hechas antes de crear la cuenta (por ejemplo, el libro) se asignan ahora.
  try {
    const token = await user.getIdToken();
    await fetch("/api/payments/apply-pending", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
  } catch {
    /* no bloquea la entrada */
  }
}

export async function crearCuenta(nombre: string, correo: string, clave: string) {
  const { auth } = await firebase();
  const cred = await createUserWithEmailAndPassword(auth, correo.trim(), clave);
  if (nombre.trim()) await updateProfile(cred.user, { displayName: nombre.trim() });
  await sincronizarPerfil(cred.user);
}

export async function entrar(correo: string, clave: string) {
  const { auth } = await firebase();
  const cred = await signInWithEmailAndPassword(auth, correo.trim(), clave);
  await sincronizarPerfil(cred.user);
}

export async function recuperarClave(correo: string) {
  const { auth } = await firebase();
  await sendPasswordResetEmail(auth, correo.trim());
}

/**
 * Lee los campos del bloque del botón (nombre, correo, contraseña) sin cambiar el marcado del tablero.
 * Marca el primer campo inválido con el aviso del navegador.
 */
export function camposDe(boton: HTMLElement) {
  const caja = boton.closest("[data-cuenta]") || boton.parentElement!;
  const get = (sel: string) => caja.querySelector<HTMLInputElement>(sel);
  return {
    nombre: get('input[autocomplete="name"]'),
    correo: get('input[type="email"]'),
    clave: get('input[type="password"]'),
  };
}

export function avisar(campo: HTMLInputElement | null, mensaje: string) {
  if (!campo) {
    alert(mensaje);
    return;
  }
  campo.setCustomValidity(mensaje);
  campo.reportValidity();
  const limpiar = () => {
    campo.setCustomValidity("");
    campo.removeEventListener("input", limpiar);
  };
  campo.addEventListener("input", limpiar);
}

/** A dónde ir después de entrar: la página del portal que pidió entrar, o el inicio del portal. */
export function destinoTrasEntrar(): string {
  const next = new URLSearchParams(window.location.search).get("next") || "";
  return /^\/portal(\/[A-Za-z0-9/_-]*)?$/.test(next) ? next : "/portal";
}
