import fs from "node:fs";
import path from "node:path";

export type Article = {
  slug: string; title: string; description: string; status: "draft" | "published";
  sections: { id: string; title: string; paragraphs: string[] }[];
  image?: { src: string; alt: string; caption: string };
};
export const preview = process.env.NODE_ENV === "development" || (process.env.VERCEL_ENV !== "production" && process.env.SENSAY_BLOG_PREVIEW === "true");
export const pageSize = 20;
export const catalogPath = (page: number) => page === 1 ? "/blog" : "/blog/page/" + page;

// Editors can preview drafts without adding the full plan to the public repository.
export function getLocalPlan() {
  if (!preview) return;
  const file = path.join(process.cwd(), "content/article-plan.json");
  if (!fs.existsSync(file)) return;
  const rows: { id: string; slug: string; title: string; edition: string; figures: { type: string }[] }[] =
    JSON.parse(fs.readFileSync(file, "utf8"));
  return rows.map(({ id, slug, title, edition, figures }) => ({
    id, slug, title, edition, figures: figures.map(f => f.type),
  }));
}

// Retain the original demo URLs for design comparisons in preview.
export function getDemos(): Article[] {
  if (!preview) return [];
  return fs.readdirSync(path.join(process.cwd(), "content/articles"))
    .filter(name => name.endsWith(".json"))
    .map(name => JSON.parse(fs.readFileSync(path.join(process.cwd(), "content/articles", name), "utf8")) as Article)
    .sort((a, b) => a.title.localeCompare(b.title, "en"));
}
