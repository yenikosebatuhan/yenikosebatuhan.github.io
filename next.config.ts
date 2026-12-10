import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// Detect GitHub Pages environment to set basePath/assetPrefix
const isGitHubPages = process.env.GITHUB_PAGES === "true";
// Served from the user site (yenikosebatuhan.github.io), so no basePath is needed.
const repoName = "";
const basePath = isGitHubPages && repoName ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  // Configure MDX
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],

  // Static export for GitHub Pages
  output: "export",
  trailingSlash: true,
  // Configure basePath/assetPrefix only for GitHub Pages project sites
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  // Exposed to the client so raw <img>/<a> to /public assets can be prefixed
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },

  // Disable server-side features for static export
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
});

export default withMDX(nextConfig);
