import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// I vjetri kishte "crawl-delay: 60" (server i ngadaltë WordPress) — hiqet me qëllim.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
