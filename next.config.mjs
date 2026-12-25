const esDesarrollo = process.env.NODE_ENV === 'development'

const politicaContenido = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://iasm-pulse.vercel.app${esDesarrollo ? " 'unsafe-eval' https://va.vercel-scripts.com" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://cdn.jsdelivr.net https://res.cloudinary.com",
  "font-src 'self'",
  "connect-src 'self' https://formspree.io https://iasm-pulse.vercel.app",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ')

const cabecerasSeguridad = [
  { key: 'Content-Security-Policy', value: politicaContenido },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async headers() {
    return [{ source: '/:path*', headers: cabecerasSeguridad }]
  },
}

export default nextConfig
