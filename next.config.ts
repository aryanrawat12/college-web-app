import type { NextConfig } from "next";

// Admin image uploads land in S3 (see lib/s3.ts); next/image must be allowed
// to load them or any page showing an uploaded photo fails to render.
const s3PublicUrl =
  process.env.AWS_S3_PUBLIC_URL ??
  (process.env.AWS_S3_BUCKET && process.env.AWS_REGION
    ? `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com`
    : null);
const s3Pattern = s3PublicUrl
  ? [new URL(`${s3PublicUrl.replace(/\/+$/, "")}/**`)]
  : [];

const nextConfig: NextConfig = {
  // News Tracker moved behind admin login.
  async redirects() {
    return [
      { source: "/news-tracker", destination: "/admin/news-tracker", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      ...s3Pattern,
    ],
  },
};

export default nextConfig;
