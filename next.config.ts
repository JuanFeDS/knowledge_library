import type { NextConfig } from 'next'

const basePath = process.env.BASE_PATH ?? ''

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: 'export',
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
