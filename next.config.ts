import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WordPress i shërbente të gjitha URL-të me trailing slash — e ruajmë identike për SEO
  trailingSlash: true,
  async redirects() {
    return [
      // WP e shërbente "home" si front page statik te "/"; slug-u /home/ vetë s'ishte
      // kurrë i indeksuar (mungon nga Yoast + sitemap-et e vjetra), por redirect defensiv
      // kundrejt bookmark-eve/linqeve të mundshme, në vend që të 404-ojë.
      { source: "/home", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
