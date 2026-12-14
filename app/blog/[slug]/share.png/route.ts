import { socialCard } from "../../SocialCard";
import { getStories } from "../../stories";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getStories().map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStories().find(item => item.slug === slug);
  if (!story) return new Response("Not found", { status: 404 });
  return socialCard(story);
}
