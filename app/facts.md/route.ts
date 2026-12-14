import { factsMarkdown } from "@/app/_agents/markdown";
import { linkFor, missing, textResponse } from "@/app/_agents/response";
import { showBlogLink } from "@/app/blog/stories";

export const dynamic = "error";

export function GET(request: Request) {
  if (!showBlogLink) return missing();
  return textResponse(factsMarkdown(linkFor(request)), "text/markdown", "/facts");
}
