import type { NextConfig } from "next";

// URL të vjetra pa /services/ (ose me slug të vjetër postimi), që lidheshin nga përmbajtja e WP-së dhe jepnin 404.
const OLD_PATHS: Record<string, string> = {
  "/rooftop-deck-installation": "/services/rooftop-deck-installation/",
  "/roof-inspections-maintenance": "/services/roof-inspections-maintenance/",
  "/new-skylight-hatch-installation": "/services/new-skylight-hatch-installation/",
  "/shingle-roof-repair-installation": "/services/shingle-roof-repair-installation/",
  "/flat-roof-installation-repair": "/services/flat-roof-installation-repair/",
  "/waterproofing-services": "/services/waterproofing-services/",
  "/protecting-your-roof-from-storm-damage": "/protecting-roof-from-storm-damage/",
  "/why-roofing-material-warranties-matter-more-than-the-price-tag": "/roofing-material-warranties-matter-more-than-price/",
};

const nextConfig: NextConfig = {
  images: {
    // Më pak variante + cache 31 ditë: fotot s'ndryshojnë, dhe kursehet kuota e optimizimit te Vercel.
    // Nëse zëvendëson një foto, jepi emër të ri skedarit.
    deviceSizes: [640, 828, 1200, 1920, 2560],
    minimumCacheTTL: 2678400,
  },
  // WordPress i shërbente të gjitha URL-të me trailing slash — e ruajmë identike për SEO
  trailingSlash: true,
  async redirects() {
    return [
      // WP e shërbente "home" si front page statik te "/"; slug-u /home/ vetë s'ishte
      // kurrë i indeksuar (mungon nga Yoast + sitemap-et e vjetra), por redirect defensiv
      // kundrejt bookmark-eve/linqeve të mundshme, në vend që të 404-ojë.
      { source: "/home", destination: "/", permanent: true },
      // Deck Tiles + Porcelain Pavers u bashkuan te Rooftop Decks & Pavers (kërkesë e klientit, dhjetor 2026).
      { source: "/services/deck-tiles-installation", destination: "/services/rooftop-deck-installation/", permanent: true },
      { source: "/services/porcelain-pedestal-pavers-system", destination: "/services/rooftop-deck-installation/", permanent: true },
      ...Object.entries(OLD_PATHS).map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
