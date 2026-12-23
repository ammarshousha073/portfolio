import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Plain files in ./out, so the site can be hosted anywhere.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
