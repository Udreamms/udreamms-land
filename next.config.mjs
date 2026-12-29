
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Entorno de Vercel también en el navegador (preview / production), para encender secciones solo en la vista previa.
  env: {
    NEXT_PUBLIC_VERCEL_ENV: process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.VERCEL_ENV || "",
    // Solo dice si el correo de Resend está configurado (sí/no); la clave nunca llega al navegador.
    NEXT_PUBLIC_CORREO_ACTIVO: process.env.RESEND_API_KEY ? "1" : "",
  },
  // El PDF de Mi libro digital no es público: lo sirve /api/portal/libro-pdf.
  outputFileTracingIncludes: { '/api/portal/libro-pdf': ['./privado/**'], '/api/pagos/libro/pdf': ['./privado/**'] },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'source.unsplash.com',
        port: '',
        pathname: '/random/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Canonical host (www ↔ apex): configurar SOLO en Vercel → Domains.
      // No duplicar aquí: provoca ERR_TOO_MANY_REDIRECTS si Vercel también redirige.
      // Legacy static files (Hostinger / Apache)
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/index.php', destination: '/', permanent: true },
      // Spanish URL aliases
      { source: '/contacto', destination: '/contact', permanent: true },
      { source: '/servicios', destination: '/services', permanent: true },
      { source: '/destino', destination: '/destinos', permanent: true },
      { source: '/preguntas-frecuentes', destination: '/faqs', permanent: true },
      { source: '/privacidad.html', destination: '/privacidad', permanent: true },
      { source: '/terminos.html', destination: '/terminos', permanent: true },
      // Legacy CSO product (suite routes are not deployed)
      { source: '/cso', destination: '/', permanent: true },
      { source: '/cso/:path*', destination: '/', permanent: true },
      { source: '/suite', destination: '/', permanent: true },
      { source: '/suite/:path*', destination: '/', permanent: true },
      // Rediseño 2027: rutas anteriores → páginas nuevas (temporales, por si se vuelve a la versión anterior)
      { source: '/visas/student', destination: '/visa', permanent: false },
      { source: '/visas/student/book', destination: '/libro', permanent: false },
      { source: '/visas/student/:path*', destination: '/visa', permanent: false },
      { source: '/referrals', destination: '/referidos', permanent: false },
      { source: '/login', destination: '/crear-cuenta', permanent: false },
      { source: '/portal/proceso', destination: '/portal/mi-proceso', permanent: false },
      { source: '/portal/visa-estudiante', destination: '/portal/programas/proceso-de-visa', permanent: false },
      { source: '/portal/curso', destination: '/portal/programas', permanent: false },
      { source: '/portal/referidos', destination: '/portal/recomienda', permanent: false },
      { source: '/portal/soporte', destination: '/portal/contacto', permanent: false },
      { source: '/portal/bienvenido', destination: '/portal', permanent: false },
      { source: '/portal/:viejo(instituciones|planes|recursos|servicios|streaming|tienda|visa-turista)', destination: '/portal', permanent: false },
      // Old bookmarks / broken internal links
      { source: '/app', destination: '/portal', permanent: true },
      { source: '/mentorship', destination: '/contact', permanent: true },
    ];
  },
};

export default nextConfig;
