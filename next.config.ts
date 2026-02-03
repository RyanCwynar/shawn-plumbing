import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/shawn-plumbing",
  assetPrefix: "/shawn-plumbing/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
