"use client";

import { useEffect } from "react";
import { guardarOrigen } from "./embudo";

/** Recuerda de dónde llegó la visita (utm, ?ref= de quien recomienda) en cualquier página. */
export default function Origen() {
  useEffect(() => guardarOrigen(), []);
  return null;
}
