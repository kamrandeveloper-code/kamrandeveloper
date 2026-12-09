import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   poweredByHeader: false, // remove x-powered-by: Next.js
  
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
        ],
      },
    ];
  },
  
  images: {
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
 formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5081",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "api.kamrandeveloper.com",
        pathname: "/uploads/**",
      },
    ],
  },

  experimental: {
    inlineCss: true,
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
};

export default nextConfig;