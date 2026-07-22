import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WordPress i shërbente të gjitha URL-të me trailing slash — e ruajmë identike për SEO
  trailingSlash: true,
};

export default nextConfig;
