import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'blackpinkupdate.com' },
    ],
  },
};

export default nextConfig;
