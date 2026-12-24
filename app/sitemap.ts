import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { publishedPaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // /thank-you/ ka noindex (shih app/[slug]/page.tsx), ndaj s'hyn në sitemap.
  return publishedPaths()
    .filter((path) => path !== "/thank-you/")
    .map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly",
      priority: path === "/" ? 1 : 0.7,
    }));
}
