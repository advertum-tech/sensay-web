import { getStories, showBlogLink } from "@/app/blog/stories";
import { preview } from "@/app/blog/content";
import { storyLink } from "@/app/_agents/markdown";
import { beta, productSummary } from "@/app/_agents/product";
import { linkFor, missing, textResponse } from "@/app/_agents/response";

export const dynamic = "error";

export function GET(request: Request) {
  if (!showBlogLink) return missing();
  const url = linkFor(request);
  const stories = getStories();
  const lines = [
    "# Sensay", "", "> " + productSummary + " " + beta, "",
    ...(preview ? ["Local preview. Articles may be unpublished drafts.", ""] : []),
    "## Desktop app", "",
    "- [Product facts](" + url("/facts.md") + ") — features, requirements and limitations",
    "- [Installers](" + url("/download.md") + ") — official links by operating system, CPU and package",
    "- [Download page](" + url("/download") + ") — HTML with direct links",
    "", "## Guides and stories", "",
    "- [Full article index](" + url("/blog/index.md") + ")",
    ...stories.slice(0, 10).map(story => storyLink(story, url)),
  ];
  return textResponse(lines.join("\n"), "text/plain");
}
