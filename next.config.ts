import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ['@prisma/client', 'bcryptjs'],
  outputFileTracingRoot: process.cwd(),
  webpack(config) {
    config.module.rules.push({
      test: /\.pdf$/i,
      type: 'asset/resource',
    });
    return config;
  },
};

export default nextConfig;
