import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // GitHub Pages has no clean-URL rewriting: without trailingSlash the
  // export writes flat features.html, and /fitdjinn.com/features would 404.
  // With it, each route exports as features/index.html, so the clean URL
  // works. (Same pattern as the McQuilter/recipes static sites.)
  trailingSlash: true,
  // GitHub Pages serves the repo at /fitdjinn.com/ until a custom domain
  // exists; the deploy workflow sets NEXT_PUBLIC_BASE_PATH=/fitdjinn.com.
  // Leave unset for local dev (served at /).
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
