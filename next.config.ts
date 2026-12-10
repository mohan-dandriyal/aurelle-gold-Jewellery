import type { NextConfig } from "next";

/**
 * Static export configuration — `next build` writes a fully static site to `out/`.
 * WebP files are exported as static responses, so the runtime optimiser is disabled.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
