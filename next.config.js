/** @type {import('next').NextConfig} */
const fs = require('fs')
const path = require('path')

const indexNowKey = process.env.INDEXNOW_KEY
if (indexNowKey) {
  const keyFile = path.join(__dirname, 'public', `${indexNowKey}.txt`)
  fs.writeFileSync(keyFile, indexNowKey)
}

const withBundleAnalyzer = process.env.ANALYZE === 'true'
  ? require('@next/bundle-analyzer')({ enabled: true })
  : (config) => config

const nextConfig = {
  output: 'export',
  // Next 16 blocks /_next assets when the page is opened via 127.0.0.1
  // while the server hostname is localhost (breaks hydration, forms, sliders).
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  images: {
    unoptimized: true,
    deviceSizes: [480, 640, 768, 1024, 1280, 1536, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
    optimizeCss: true,
    // Keep CSS as a cacheable stylesheet so raw HTML stays small for AI crawlers.
    inlineCss: false,
    // Windows EPERM/corrupt packfile workaround (replaces webpack memory cache).
    turbopackFileSystemCacheForDev: false,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  productionBrowserSourceMaps: false,
}

module.exports = withBundleAnalyzer(nextConfig)
