// Read server HTML as a crawler would. All HTTP requests stay on loopback.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
const { parse } = createRequire(import.meta.url)("next/dist/compiled/node-html-parser");

const port = Number(process.argv[2] ?? 3017);
assert(Number.isInteger(port) && port > 0 && port < 65536, "Expected a local port");
const local = "http://127.0.0.1:" + port;
const origin = "https://www.sensay.app";
const preview = !process.argv.includes("--production");
const titles = new Set();
const descriptions = new Set();
const images = new Set();
const links = new Map();

async function get(path, status = 200) {
  const url = new URL(path, local);
  assert.equal(url.origin, local);
  const response = await fetch(url, { redirect: "manual", headers: { "user-agent": "Twitterbot/1.0" } });
  assert.equal(response.status, status, path + " returned " + response.status);
  return response;
}
const html = async path => parse(await (await get(path)).text());
const attr = (node, selector, name) => node.querySelector(selector)?.getAttribute(name);
const json = doc => JSON.parse(doc.querySelector('script[type="application/ld+json"]').rawText);
const hrefs = (doc, selector) => doc.querySelectorAll(selector).map(node => node.getAttribute("href"));

async function checkPage(path, doc, article) {
  const head = doc.querySelector("head");
  const meta = key => attr(head, 'meta[name="' + key + '"], meta[property="' + key + '"]', "content");
  const canonical = origin + path;
  const title = head.querySelector("title")?.text.trim();
  assert(title && !titles.has(title), "Missing or duplicate title " + path);
  titles.add(title);
  assert(meta("description") && !descriptions.has(meta("description")), "Missing or duplicate description " + path);
  descriptions.add(meta("description"));
  assert.equal(doc.querySelectorAll("main h1").length, 1, path);
  assert.deepEqual(hrefs(head, 'link[rel="canonical"]'), [canonical]);
  assert.match(meta("robots"), preview ? /noindex/ : /^index, follow/);
  assert.equal(meta("og:url"), canonical);
  assert.equal(meta("og:type"), article ? "article" : "website");
  assert.equal(meta("twitter:card"), "summary_large_image");
  for (const prefix of ["og:", "twitter:"]) {
    assert(meta(prefix + "title"));
    assert.equal(meta(prefix + "description"), meta("description"));
    assert(meta(prefix + "image:alt"));
    assert.equal(meta(prefix + "image"), origin + (article ? path : "/blog") + "/share.png");
  }
  const image = new URL(meta("og:image")).pathname;
  if (!images.has(image)) {
    const response = await get(image);
    assert.match(response.headers.get("content-type"), /^image\/png/);
    if (preview) assert.match(response.headers.get("x-robots-tag"), /noindex/);
    const png = Buffer.from(await response.arrayBuffer());
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
    images.add(image);
  }
  assert(!hrefs(doc, "a").some(link => link?.includes("/journal-preview")));
  for (const link of hrefs(doc, 'a[href^="#"]')) {
    assert(doc.querySelector(link), path + " broken anchor " + link);
  }
  const schema = json(doc);
  assert.equal(schema["@context"], "https://schema.org");
  const crumbs = schema.breadcrumb ?? schema["@graph"].find(item => item["@type"] === "BreadcrumbList");
  assert.equal(crumbs.itemListElement.at(-1).item, canonical);
  if (article) {
    const post = schema["@graph"].find(item => item["@type"] === "BlogPosting");
    assert.equal(post.url, canonical);
    assert.equal(post.headline, doc.querySelector("h1").text.replace(/\s+/g, " ").trim());
    assert.equal(post.image, meta("og:image"));
    assert.equal(post.description, meta("description"));
    assert.equal(post.datePublished, meta("article:published_time"));
    assert.equal(post.dateModified, meta("article:modified_time"));
    assert(doc.querySelectorAll("article section p").length > 0);
    assert(doc.querySelector('main a[href="/blog"]'));
    const inline = new Set(hrefs(doc, "article section a"));
    const related = hrefs(doc, 'nav[aria-label="Related reading"] li a');
    for (const href of related) assert(!inline.has(href), path + " repeats an inline link in Keep reading: " + href);
    links.set(path, related);
  } else {
    assert.equal(schema["@type"], "CollectionPage");
    assert.deepEqual(schema.mainEntity.itemListElement.map(item => item.url),
      hrefs(doc, "main article a").map(href => origin + href));
  }
}

function checkPagination(doc, path) {
  const nav = doc.querySelector('nav[aria-label="Article pages"]');
  if (!nav) return;
  const current = path === "/blog" ? 1 : Number(path.split("/").pop());
  const url = n => n === 1 ? "/blog" : "/blog/page/" + n;
  const slots = nav.querySelectorAll("li").map(item => item.text.trim());
  const last = Number(slots.at(-1));
  assert(last > 1 && current <= last, path);
  assert.equal(slots.length, Math.min(last, 7), path);
  assert.equal(slots[0], "1", path);
  assert.deepEqual(hrefs(nav, 'a[aria-current="page"]'), [path], path);
  assert.deepEqual(hrefs(nav, 'a[rel="prev"]'), current > 1 ? [url(current - 1)] : [], path);
  assert.deepEqual(hrefs(nav, 'a[rel="next"]'), current < last ? [url(current + 1)] : [], path);
  for (const n of [current - 1, current, current + 1]) {
    if (n >= 1 && n <= last) assert(slots.includes(String(n)), path);
  }
  for (let i = 1; i < slots.length; i++) {
    if (slots[i] === "…") {
      assert(Number(slots[i + 1]) - Number(slots[i - 1]) > 2, path + " unnecessary ellipsis");
    } else if (slots[i - 1] !== "…") {
      assert.equal(Number(slots[i]), Number(slots[i - 1]) + 1, path + " missing ellipsis");
    }
  }
  assert.deepEqual(hrefs(nav, "li a"), slots.filter(n => n !== "…").map(n => url(Number(n))), path);
  assert.deepEqual(hrefs(doc, "#catalog-pages a"), Array.from({ length: last }, (_, i) => url(i + 1)), path);
}

const robots = await (await get("/robots.txt")).text();
assert(robots.includes("Allow: /") && robots.includes("Sitemap: " + origin + "/sitemap.xml"));
const xml = parse(await (await get("/sitemap.xml")).text());
const urls = xml.querySelectorAll("loc").map(loc => loc.text);
const home = await html("/");
assert.equal(attr(home, 'link[rel="canonical"]', "href"), origin + "/");
const pages = new Set(["/blog"]);
const articles = new Set();
for (const path of pages) {
  const doc = await html(path);
  const entries = hrefs(doc, "main article a");
  if (entries.length === 0) {
    assert.equal(path, "/blog");
    assert.match(attr(doc, 'meta[name="robots"]', "content"), /noindex/);
    break;
  }
  await checkPage(path, doc, false);
  checkPagination(doc, path);
  assert(doc.querySelector('main input[type="search"]'), "Missing catalog search on " + path);
  if (path === "/blog") {
    for (const slug of ["voice-typing-mac", "voice-typing-windows-11", "voice-typing-linux"]) {
      assert(entries.includes("/blog/" + slug), "Missing first-page guide: " + slug);
    }
  }
  for (const href of entries) {
    assert.match(href, /^\/blog\/[a-z0-9-]+$/);
    assert(!articles.has(href), "Duplicate " + href);
    articles.add(href);
  }
  for (const href of hrefs(doc, 'nav[aria-label="Article pages"] a')) pages.add(href);
}
function checkSiteNavigation(doc, path) {
  const header = doc.querySelector("header");
  assert(header.querySelector('a[href="/"]'), path + " home link");
  assert.match(header.text, /try free/i, path + " primary action");
  const footer = doc.querySelector("footer");
  assert(footer.querySelector('img[alt="Advertum"]'), path + " footer logo");
  assert.match(footer.text, /Tallinn/);
  assert.doesNotMatch(footer.text, /get directions/i);
  const publicLinks = articles.size > 0;
  assert.deepEqual(hrefs(header, 'nav a'), publicLinks ? ["/blog", "/download"] : [], path + " header links");
  assert.deepEqual(hrefs(footer, 'nav a'), publicLinks ? ["/download", "/blog", "/facts"] : [], path + " footer links");
  if (publicLinks) {
    const section = path.startsWith("/blog/") ? "/blog" : path;
    for (const area of [header, footer]) {
      assert.equal(area.querySelector('nav a[href="/blog"]').text.trim(), "Guides & Stories");
      const active = area.querySelectorAll('nav a[aria-current]');
      const shouldHighlight = section !== "/" && (area === footer || section !== "/facts");
      assert.deepEqual(active.map(link => link.getAttribute("href")), shouldHighlight ? [section] : [], path);
    }
  }
}
checkSiteNavigation(home, "/");
if (articles.size) {
  for (const path of ["/download", "/facts", "/blog", articles.values().next().value]) {
    checkSiteNavigation(await html(path), path);
  }
}
const search = await get("/blog/search.json");
assert.match(search.headers.get("x-robots-tag") ?? "", /noindex/);
const index = await search.json();
assert.deepEqual(index.map(item => item.href).sort(), [...articles].sort(), "Search and catalog differ");
assert(index.every(item => item.headline && item.words), "Incomplete search index");
const expected = [origin + "/"];
if (!preview && articles.size) expected.push(...["/facts", "/download", ...pages, ...articles].map(path => origin + path));
assert.deepEqual(urls.sort(), expected.sort(), "Sitemap and visible catalog differ");
for (const path of articles) await checkPage(path, await html(path), true);
for (const [path, related] of links) {
  assert.equal(related.length, new Set(related).size);
  for (const href of related) assert(href !== path && articles.has(href), path + " → " + href);
}
const inbound = new Set([...links.values()].flat());
const missing = [...articles].filter(path => !inbound.has(path));
if (missing.length) console.warn("Without incoming recommendations", missing);
for (const suffix of ["0", "-1", "abc", "1", "02", pages.size + 1]) await get("/blog/page/" + suffix, 404);
await get("/blog/this-article-does-not-exist", 404);
await get("/blog/this-article-does-not-exist/share.png", 404);
if (preview) {
  assert.match(attr(await html("/journal-preview"), 'meta[name="robots"]', "content"), /noindex/);
} else {
  const { routes, dynamicRoutes } = JSON.parse(await readFile(
    new URL("../.next/prerender-manifest.json", import.meta.url), "utf8"));
  for (const path of [...pages, ...articles]) {
    assert.equal(routes[path]?.initialRevalidateSeconds, false, "Expected static HTML for " + path);
  }
  assert.deepEqual(Object.keys(routes).filter(path => routes[path].srcRoute === "/blog/[slug]").sort(),
    [...articles].sort(), "Prerendered articles and catalog differ");
  for (const pattern of ["/blog/[slug]", "/blog/page/[number]"]) {
    assert.equal(dynamicRoutes[pattern]?.fallback, false, "Unexpected on-demand rendering for " + pattern);
  }
  const published = JSON.parse(await readFile(
    new URL("../content/blog-catalog.json", import.meta.url), "utf8"));
  assert.deepEqual([...articles].sort(), published.map(({ slug }) => "/blog/" + slug).sort(),
    "Public catalog and release list differ");
  for (const path of ["/journal-preview", "/journal-preview/pilot"]) {
    await get(path, 404);
  }
}
console.log("SEO checks passed", { preview, pages: pages.size, articles: articles.size, images: images.size,
  relatedLinks: [...links.values()].flat().length, sitemapUrls: urls.length });
