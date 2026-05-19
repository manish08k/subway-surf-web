import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    'three',
    '@react-three/fiber',
    '@react-three/drei',
    '@react-three/rapier',
    '@react-three/postprocessing',
    'postprocessing',
  ],
  experimental: {
    optimizePackageImports: ['three', 'framer-motion'],
  },
};

export default nextConfig;
