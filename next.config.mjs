/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'asecsolutions.danielherrera.marketing',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
}

export default nextConfig
