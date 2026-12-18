import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // GitHub Pages has no clean-URL rewriting: without trailingSlash the
  // export writes flat features.html, and /fitdjinn.com/features would 404.
  // With it, each route exports as features/index.html, so the clean URL
  // works. (Same pattern as the McQuilter/recipes static sites.)
  trailingSlash: true,
  // The custom domain fitdjinn.com serves the site at /, so this stays
  // unset in production and local dev. It would only be /fitdjinn.com if
  // served from fitdjinn.github.io/fitdjinn.com/ without a custom domain.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
