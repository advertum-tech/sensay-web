import { storyBody } from "@/app/_agents/markdown";
import { normalize, type SearchEntry } from "../search";
import { getStories } from "../stories";

export const dynamic = "force-static";

export function GET() {
  const stories = getStories();
  const index: SearchEntry[] = stories.map(story => {
    const body = storyBody(story, stories, () => "").join(" ");
    return {
      href: story.href, headline: story.headline.join(" "), topic: story.topic,
      title: story.title, summary: story.summary,
      words: [...new Set(normalize(body).split(" "))].join(" "),
    };
  });
  return Response.json(index, { headers: { "X-Robots-Tag": "noindex" } });
}
