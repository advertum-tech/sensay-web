import type { MetadataRoute } from "next";
import { locale } from "./locales";
import { catalogPath, pageSize, preview } from "./blog/content";
import { productPages } from "./_agents/product";
import { CONSENT_REQUIRED } from "./consent/consent";
import { legalPages } from "./(legal)/legal";
import { getStories } from "./blog/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, locale.metadata.url).href;
  const pages: MetadataRoute.Sitemap = [{ url: url("/") }];
  if (preview) return pages;

  // sensayapp.ru has no legal pages.
  if (CONSENT_REQUIRED) pages.push(...legalPages.map(page => ({ url: url(page.path) })));

  const stories = getStories();
  if (stories.length) pages.push(...productPages.map(page => ({ url: url(page.path) })));
  for (let page = 1; page <= Math.ceil(stories.length / pageSize); page++) {
    pages.push({ url: url(catalogPath(page)) });
  }
  for (const story of stories) {
    pages.push({ url: url(story.href), lastModified: story.updatedAt ?? story.publishedAt });
  }
  return pages;
}
