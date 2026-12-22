import { siteImageRedirects } from './lib/site-images.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_DETAIL_PAGES_ENABLED: process.env.CONTEXT === 'production' ? 'false' : 'true',
  },
  experimental: {
    agentUpgrade: 'security',
  },
  async redirects() {
    return Object.entries(siteImageRedirects).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }]
  },
}

export default nextConfig
