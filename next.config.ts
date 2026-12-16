import type { NextConfig } from "next";
import path from "path";

// Set at build/deploy time once Supabase Storage is provisioned.
const supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;
const supabaseAssetHostname = "gmnnifngyjjksorcziow.supabase.co";

const nextConfig: NextConfig = {
  // Personal design preview. Never forward enquiries or staff requests to production.
  async rewrites() {
    return { beforeFiles: [
      { source: "/api/:path*", destination: "/preview-disabled" },
      { source: "/staff/:path*", destination: "/preview-disabled" }
    ] };
  },
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    // Vercel currently returns 402 for fresh optimization requests on this project.
    // Serve source images directly until image optimization is available again.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.s3waas.gov.in",
      },
      {
        protocol: "https",
        hostname: supabaseAssetHostname,
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "duhvjxxyipcfeywsminh.supabase.co",
        pathname: "/storage/v1/object/public/chp-gallery/**",
      },
      ...(supabaseHostname
        ? [
          {
            protocol: "https" as const,
            hostname: supabaseHostname,
            pathname: "/storage/v1/object/public/**",
          },
        ]
        : []),
    ],
  },
};

export default nextConfig;
