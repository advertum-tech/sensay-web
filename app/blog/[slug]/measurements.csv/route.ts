import { missing, textResponse } from "@/app/_agents/response";
import { getStories } from "../../stories";

export const dynamic = "error";
export const dynamicParams = false;

export function generateStaticParams() {
  return getStories().filter(story => story.dataset).map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStories().find(entry => entry.slug === slug);
  if (!story?.dataset) return missing();
  const csv = [
    "metric,percentile,milliseconds",
    ...story.dataset.rows.map(({ metric, percentile, milliseconds }) =>
      [metric, percentile, milliseconds].join(",")),
  ].join("\r\n");
  const response = textResponse(csv, "text/csv", story.href);
  response.headers.set("Content-Disposition", 'attachment; filename="' + slug + '.csv"');
  return response;
}
