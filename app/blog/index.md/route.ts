import { storyLink } from "@/app/_agents/markdown";
import { linkFor, missing, textResponse } from "@/app/_agents/response";
import { getStories } from "../stories";

export const dynamic = "error";

export function GET(request: Request) {
  const stories = getStories();
  if (!stories.length) return missing();
  const url = linkFor(request);
  return textResponse(["# Sensay — Guides & Stories", "",
    "[Product facts](" + url("/facts.md") + ") · [Installers](" + url("/download.md") + ")", "",
    ...stories.map(story => storyLink(story, url) + " — " + story.summary),
  ].join("\n"), "text/markdown", "/blog");
}
