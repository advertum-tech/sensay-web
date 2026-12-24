import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDemos } from "../content";
import { ArticleSchema, articleMetadata } from "../seo";
import { getStories } from "../stories";
import { StoryArticle } from "../StoryArticle";
import { LegacyArticle } from "../LegacyArticle";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "error";
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = new Set([...getStories(), ...getDemos()].map(item => item.slug));
  return Array.from(slugs, slug => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = getStories().find(item => item.slug === slug);
  if (story) return articleMetadata(story);

  const demo = getDemos().find(item => item.slug === slug);
  if (!demo) notFound();
  return { title: demo.title + " | Sensay", description: demo.description, robots: { index: false, follow: false } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const list = getStories();
  const story = list.find(item => item.slug === slug);
  if (story) return <>
    <link rel="alternate" type="text/markdown" href={story.href + "/index.md"} />
    <ArticleSchema story={story} />
    <StoryArticle story={story} list={list} />
  </>;

  const demos = getDemos();
  const demo = demos.find(item => item.slug === slug);
  if (!demo) notFound();
  return <LegacyArticle article={demo} articles={demos} />;
}
