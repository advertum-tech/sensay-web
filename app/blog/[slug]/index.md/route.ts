import { storyMarkdown } from "@/app/_agents/markdown";
import { linkFor, missing, textResponse } from "@/app/_agents/response";
import { getStories } from "../../stories";

export const dynamic = "error";
export const dynamicParams = false;

export function generateStaticParams() {
  return getStories().map(({ slug }) => ({ slug }));
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stories = getStories();
  const story = stories.find(item => item.slug === slug);
  if (!story) return missing();
  return textResponse(storyMarkdown(story, stories, linkFor(request)), "text/markdown", story.href);
}
