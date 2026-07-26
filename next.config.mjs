/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      // The shadcn registry (github.com/evilrabbit/lifeline) under a
      // clean URL: evilrabbit.com/r/lifeline.json proxies the registry
      // deployment, staying fresh with every registry deploy.
      {
        source: "/r/:path*",
        destination: "https://lifeline-evil-rabbit.vercel.app/r/:path*",
      },
    ]
  },
  async redirects() {
    return [
      // The World Cup lifeline moved to /2026/world-cup; middleware maps
      // both forms for the lifeline subdomain.
      {
        source: "/world-cup-2026",
        destination: "/2026/world-cup",
        permanent: true,
      },
      {
        source: "/lifeline/world-cup-2026",
        destination: "/lifeline/2026/world-cup",
        permanent: true,
      },
      // /nirvana now serves the embedded framing itself, so the separate
      // /nirvana/embed page is gone. The URL was live, so it points at the
      // one that replaced it rather than 404ing.
      {
        source: "/nirvana/embed",
        destination: "/nirvana",
        permanent: true,
      },
      {
        source: "/lifeline/nirvana/embed",
        destination: "/lifeline/nirvana",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
