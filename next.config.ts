import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  experimental: {
    // Menos archivos JS y más grandes: la landing es una sola página
    turbopackChunking: {
      minChunkSize: 1000000,
      maxChunkCountPerGroup: 1,
      maxMergeChunkSize: 2000000,
    },
  },
}

export default nextConfig
