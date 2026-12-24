"use client";

import { useReducer, useRef, type CSSProperties } from "react";

/**
 * Pequeño puente para usar, sin cambios, la lógica que trae cada tablero del lienzo
 * (clase con `state`, `setState` y `renderVals()`).
 */
export class DCLogic<S extends Record<string, any> = any, P = any> {
  props: P;
  state: S = {} as S;
  _rerender: () => void = () => {};

  constructor(props?: P) {
    this.props = (props ?? {}) as P;
  }

  setState(patch: Partial<S> | ((s: S) => Partial<S>)) {
    const next = typeof patch === "function" ? patch(this.state) : patch;
    this.state = { ...this.state, ...next };
    this._rerender();
  }

  renderVals(): Record<string, any> {
    return {};
  }
}

export function useDC<T extends DCLogic>(Klass: new (props?: any) => T, props?: any) {
  const ref = useRef<T | null>(null);
  const [, force] = useReducer((n: number) => n + 1, 0);
  if (!ref.current) {
    ref.current = new Klass(props);
  }
  ref.current._rerender = force;
  return ref.current.renderVals();
}

/** Convierte un estilo escrito como texto CSS ("color: red; font-size: 12px") en objeto de React. */
export function css(text: string | undefined | null): CSSProperties {
  const out: Record<string, string> = {};
  if (!text) return out;
  let depth = 0;
  let buf = "";
  const decls: string[] = [];
  for (const ch of String(text)) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === ";" && depth === 0) {
      decls.push(buf);
      buf = "";
    } else {
      buf += ch;
    }
  }
  decls.push(buf);
  for (const d of decls) {
    const i = d.indexOf(":");
    if (i < 0) continue;
    const prop = d.slice(0, i).trim();
    const value = d.slice(i + 1).trim();
    if (!prop) continue;
    const key = prop.startsWith("--")
      ? prop
      : prop
          .replace(/^-ms-/, "ms-")
          .replace(/^-/, "")
          .replace(/-([a-z])/g, (_, c) => c.toUpperCase())
          .replace(/^(webkit|moz)/, (m) => m[0].toUpperCase() + m.slice(1));
    out[key] = value;
  }
  return out as CSSProperties;
}
