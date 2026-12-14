import type { MetadataRoute } from "next";
import { locale } from "./locales";

export default function robots(): MetadataRoute.Robots {
  // Crawlers must be able to read noindex on preview pages.
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", locale.metadata.url).href,
  };
}
