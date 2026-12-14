import type { Metadata } from "next";
import { JsonLd } from "@/app/JsonLd";
import { en } from "@/app/locales/en";
import type { Catalog } from "./catalog";
import { preview } from "./content";
import type { Story } from "./stories";

const site = en.metadata;
const absolute = (path: string) => new URL(path, site.url).href;
const name = "Guides & Stories";
const description = "Practical guides to voice typing, better workflows, and stories from the team building Sensay.";
const author = "Sensay team";
const catalogImage = absolute("/blog/share.png");
const storyImage = (story: Story) => absolute(story.href + "/share.png");
export const imageSize = { width: 1200, height: 630 };

type Meta = {
  title: string;
  description: string;
  url: string;
  image: string;
  alt: string;
  index: boolean;
  story?: Story;
};

function metadata({ title, description, url, image, alt, index, story }: Meta): Metadata {
  return {
    title: title + " | " + site.siteName,
    description,
    alternates: { canonical: url },
    robots: !preview && index
      ? { index: true, follow: true, "max-image-preview": "large" }
      : { index: false, follow: false },
    authors: story ? [{ name: author }] : undefined,
    openGraph: {
      title, description, url,
      siteName: site.siteName,
      locale: site.ogLocale,
      images: [{ url: image, type: "image/png", ...imageSize, alt }],
      ...(story ? {
        type: "article" as const,
        publishedTime: story.publishedAt,
        modifiedTime: story.updatedAt,
        authors: [author],
        section: story.topic,
      } : { type: "website" as const }),
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt }] },
  };
}

function catalogTitle(page: number) {
  return page === 1 ? name : name + " · Page " + page;
}

export function catalogMetadata({ page, path, ordered }: Catalog) {
  return metadata({
    title: catalogTitle(page), description: page === 1 ? description : "Page " + page + ". " + description,
    url: absolute(path), image: catalogImage, alt: "Sensay — " + name, index: ordered.length > 0,
  });
}

export function articleMetadata(story: Story) {
  return metadata({
    title: story.title, description: story.summary, url: absolute(story.href),
    image: storyImage(story), alt: story.headline.join(" "), index: story.status === "published", story,
  });
}

function breadcrumbs(current?: { name: string; url: string }) {
  const path = [{ name: site.siteName, url: absolute("/") }, { name, url: absolute("/blog") }];
  if (current) path.push(current);
  return {
    "@type": "BreadcrumbList",
    itemListElement: path.map(({ name, url }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: url,
    })),
  };
}

export function CatalogSchema({ catalog }: { catalog: Catalog }) {
  if (!catalog.ordered.length) return null;
  const url = absolute(catalog.path);
  const title = catalogTitle(catalog.page);
  return <JsonLd data={{
    "@type": "CollectionPage", name: title, description, url, inLanguage: "en",
    breadcrumb: breadcrumbs(catalog.page > 1 ? { name: title, url } : undefined),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: catalog.ordered.map((story, i) => ({
        "@type": "ListItem", position: i + 1, name: story.headline.join(" "), url: absolute(story.href),
      })),
    },
  }} />;
}

export function ArticleSchema({ story }: { story: Story }) {
  const url = absolute(story.href);
  const headline = story.headline.join(" ");
  return <JsonLd data={{
    "@graph": [
      {
        "@type": "BlogPosting", "@id": url + "#article", url, mainEntityOfPage: url,
        headline, description: story.summary, inLanguage: "en", articleSection: story.topic,
        isPartOf: { "@type": "Blog", name, url: absolute("/blog") },
        hasPart: story.dataset && {
          "@type": "Dataset", url: url + "#measurements",
          name: story.dataset.title, description: story.dataset.scope,
          distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: url + "/measurements.csv" },
        },
        image: storyImage(story),
        author: { "@type": "Organization", name: author, url: absolute("/") },
        publisher: { "@type": "Organization", name: site.siteName, url: absolute("/") },
        datePublished: story.publishedAt, dateModified: story.updatedAt,
      },
      breadcrumbs({ name: headline, url }),
    ],
  }} />;
}
