import { preview } from "@/app/blog/content";
import { origin } from "./product";

// Preview links should be usable without taking the reader to the public site.
export function linkFor(request: Request) {
  if (!preview) return (path: string) => new URL(path, origin).href;
  const local = new URL(request.url);
  const host = request.headers.get("host");
  const base = host && /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/.test(host)
    ? local.protocol + "//" + host : origin;
  return (path: string) => new URL(path, base).href;
}

export function textResponse(body: string, type: string, canonical?: string) {
  const headers = new Headers({
    "Content-Type": type + "; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": preview ? "noindex, nofollow" : "noindex, follow",
    "Cache-Control": preview ? "private, no-store" : "public, max-age=300",
  });
  if (canonical) headers.set("Link", "<" + origin + canonical + '>; rel="canonical"');
  return new Response(body.trimEnd() + "\n", { headers });
}

export function missing() {
  return new Response("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex" } });
}
