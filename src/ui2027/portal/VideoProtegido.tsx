"use client";

import { useEffect, useState, type VideoHTMLAttributes } from "react";
import { useSesion } from "./Sesion";

const DEMO = process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_PORTAL_DEMO === "1";

/** Video de pago: pide su enlace firmado con la sesión del estudiante y luego lo reproduce como el tablero. */
export default function VideoProtegido({ id, ...resto }: { id: string } & VideoHTMLAttributes<HTMLVideoElement>) {
  const { usuario } = useSesion();
  const [src, setSrc] = useState<string | undefined>(DEMO ? `/medios/${id}.mp4` : undefined);
  useEffect(() => {
    if (DEMO || !usuario) return;
    let vivo = true;
    (async () => {
      try {
        const r = await fetch(`/api/medios/video?id=${id}`, { headers: { Authorization: `Bearer ${await usuario.getIdToken()}` } });
        const d = await r.json();
        if (vivo && d.url) setSrc(d.url);
      } catch {}
    })();
    return () => { vivo = false; };
  }, [id, usuario]);
  return <video src={src} {...resto} />;
}
