import type { NextConfig } from 'next'

// Exportación estática: genera /out (HTML/CSS/JS), sin servidor Node en producción.
// Las cabeceras de seguridad se aplican en el hosting: ver public/_headers y deploy/nginx.conf
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true },
}

export default nextConfig
