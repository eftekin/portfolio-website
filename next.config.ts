import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // photos are pre-sized in public/ and public/thumbs/, so skip Vercel image optimization
  images: { unoptimized: true },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  async headers() {
    return [
      {
        source: "/:file(.+\\.mp4)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
