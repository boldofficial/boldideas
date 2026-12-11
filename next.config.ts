import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  // The city pages were retired when the site went global; send old links home.
  async redirects() {
    return [
      { source: '/locations', destination: '/', permanent: true },
      { source: '/locations/:slug*', destination: '/', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
