import { notFound } from "next/navigation";
import { catalogPath, pageSize } from "./content";
import { getStories } from "./stories";

// The page and its JSON-LD share the same reading order, including featured stories.
export function getCatalog(raw?: string) {
  const page = raw === undefined ? 1 : Number(raw);
  if (raw !== undefined && (!/^[1-9]\d*$/.test(raw) || !Number.isSafeInteger(page) || page < 2)) notFound();
  const articles = getStories();
  const pages = Math.max(1, Math.ceil(articles.length / pageSize));
  if (page > pages) notFound();

  const stories = articles.slice((page - 1) * pageSize, page * pageSize);
  const front = page === 1 ? stories : [];
  const feature = front.find(story => story.id === "A420");
  const email = front.find(story => story.id === "A028");
  const draft = front.find(story => story.id === "A029");
  const pair = email && draft ? { email, draft } : undefined;
  const cards = [...(feature ? [feature] : []), ...(pair ? [pair.email, pair.draft] : [])];
  const rest = stories.filter(story => !cards.includes(story));
  return { page, pages, path: catalogPath(page), feature, pair, rest, ordered: [...cards, ...rest] };
}

export type Catalog = ReturnType<typeof getCatalog>;
