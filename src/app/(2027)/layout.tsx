import type { Metadata, Viewport } from "next";

import "./base2027.css";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";
import MetaPixel from "@/ui2027/MetaPixel";
import Origen from "@/ui2027/Origen";
import { rootMetadata } from "@/lib/seo";

/*
 * Diseño Udreamms 2027 (web pública y plataforma del estudiante).
 * Es un layout raíz aparte del de la web clásica: no carga Tailwind ni sus
 * estilos base, para que cada página se vea igual que su tablero del lienzo.
 */

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#4A111D",
};

export default function Layout2027({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Las mismas tipografías del lienzo, con sus nombres originales. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@1,400;1,500;1,600;1,700&family=Inter:wght@400;500;600;700&display=swap"
        />
        <MetaPixel />
      </head>
      <body>
        <GoogleAnalytics />
        <Origen />
        <OrganizationJsonLd />
        {children}
      </body>
    </html>
  );
}
