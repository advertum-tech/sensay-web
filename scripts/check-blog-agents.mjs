// Exercise server responses with agent user agents. Never follow links off this local server.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { parse } = createRequire(import.meta.url)("next/dist/compiled/node-html-parser");
const port = Number(process.argv[2] ?? 3017);
assert(Number.isInteger(port) && port > 0 && port < 65536, "Expected a local port");
const local = "http://127.0.0.1:" + port;
const origin = "https://www.sensay.app";
const preview = !process.argv.includes("--production");
const base = preview ? local : origin;
const agents = ["Claude-SearchBot", "Claude-User", "OAI-SearchBot", "ChatGPT-User"];

// Two guides describe the Mac speech service in plain text. Keep checking
// every link, other local address and preview URL in the same documents.
const speechExamples = new Map([
  ["/blog/self-hosted-dictation/index.md", "the base could be http://127.0.0.1:9410."],
  ["/blog/where-does-a-dictation-app-send-your-audio/index.md", "A server at 127.0.0.1 receives the request"],
]);

function checkProductionText(path, body) {
  const example = speechExamples.get(path);
  const checked = example ? body.replace(example, "") : body;
  assert(!/localhost|127\.0\.0\.1|unpublished drafts/.test(checked), "Preview content in " + path);
}

async function get(path, agent = agents[0], status = 200) {
  const url = new URL(path, local);
  assert.equal(url.origin, local);
  const response = await fetch(url, { redirect: "manual", headers: { "user-agent": agent } });
  assert.equal(response.status, status, agent + " " + path + " returned " + response.status);
  return response;
}
async function text(path, type, canonical, agent) {
  const response = await get(path, agent);
  assert.equal(response.headers.get("content-type").split(";")[0], type);
  assert.match(response.headers.get("x-robots-tag"), /noindex/);
  if (canonical) assert.equal(response.headers.get("link"), '<' + origin + canonical + '>; rel="canonical"');
  const body = await response.text();
  assert(!body.includes("/journal-preview"));
  if (!preview) checkProductionText(path, body);
  return body.trim();
}
const html = async (path, agent) => parse(await (await get(path, agent)).text());
const hrefs = (doc, selector) => doc.querySelectorAll(selector).map(node => node.getAttribute("href"));
const schema = doc => JSON.parse(doc.querySelector('main script[type="application/ld+json"]').rawText);
const clean = node => node.text.replace(/\s+/g, " ").trim();
const mdUrls = md => [...md.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map(match => match[1]);
const articleLinks = md => mdUrls(md).filter(url => /\/blog\/[\w-]+\/index\.md$/.test(url));

function checkHead(doc, path) {
  assert.deepEqual(hrefs(doc, 'head link[rel="describedby"]'), ["/llms.txt"]);
  assert.deepEqual(hrefs(doc, 'head link[rel="alternate"][type="text/markdown"]'), [path]);
  assert(doc.querySelector('footer a[href="/download"]'));
  assert(doc.querySelector('footer a[href="/facts"]'));
}

const catalog = await html("/blog");
const visible = !!catalog.querySelector("main article");
assert(visible || !preview, "Expected preview articles");
const first = catalog.querySelector("main article a")?.getAttribute("href");
for (const agent of agents) {
  const robots = await (await get("/robots.txt", agent)).text();
  assert.deepEqual(robots.split(/\r?\n/).filter(line => /^(user-agent|allow|disallow):/i.test(line)),
    ["User-Agent: *", "Allow: /"]);
  if (!visible) {
    for (const path of ["/llms.txt", "/blog/index.md", "/facts", "/facts.md", "/download", "/download.md"]) {
      await get(path, agent, 404);
    }
    continue;
  }
  const manifest = await text("/llms.txt", "text/plain", null, agent);
  for (const path of ["/facts.md", "/download.md", "/download", "/blog/index.md"]) {
    assert(mdUrls(manifest).includes(base + path), agent + " missing " + path);
  }
  const article = await html(first, agent);
  checkHead(article, first + "/index.md");
  assert((await text(first + "/index.md", "text/markdown", first, agent)).includes(clean(article.querySelector("#answer"))));
  assert((await html("/download", agent)).querySelector("section li a"));
}
assert.equal(!!(await html("/")).querySelector('link[href="/llms.txt"]'), visible);
await get("/blog/no-such-story/index.md", agents[0], 404);
await get("/blog/no-such-story/measurements.csv", agents[0], 404);
if (!visible) {
  assert(!catalog.querySelector('link[href="/llms.txt"]'));
  console.log("Agent checks passed. No public articles or agent feeds.", agents);
  process.exit(0);
}

const downloads = await html("/download");
checkHead(downloads, "/download.md");
const installers = hrefs(downloads, "main section li a");
assert.equal(new Set(installers).size, 9);
const links = await text("/download.md", "text/markdown", "/download");
assert.deepEqual(mdUrls(links), [...installers, base + "/download"]);
const software = schema(downloads).mainEntity.itemListElement.map(row => row.item);
assert.deepEqual(software.map(item => item.downloadUrl), installers);
assert.deepEqual([...new Set(software.map(item => item.operatingSystem))], ["macOS", "Windows", "Linux"]);
for (const item of software) {
  const url = new URL(item.downloadUrl);
  assert.equal(url.origin, "https://sensay-app.s3.eu-west-1.amazonaws.com");
  assert(url.pathname.includes(item.softwareVersion) && item.processorRequirements);
  assert(links.includes(item.operatingSystem + " " + item.softwareVersion));
}
const facts = await html("/facts");
checkHead(facts, "/facts.md");
assert.equal(schema(facts).downloadUrl, origin + "/download");
const answers = await text("/facts.md", "text/markdown", "/facts");
assert(facts.querySelectorAll("dt").length >= 8);
for (const item of facts.querySelectorAll("dt,dd")) assert(answers.includes(clean(item)));
for (const [path, doc] of [["/facts", facts], ["/download", downloads]]) {
  assert.deepEqual(hrefs(doc, 'link[rel="canonical"]'), [origin + path]);
  assert.match(doc.querySelector('meta[name="robots"]').getAttribute("content"), preview ? /noindex/ : /^index, follow/);
}
const paths = new Set(["/blog"]);
const articles = [];
for (const path of paths) {
  const doc = path === "/blog" ? catalog : await html(path);
  checkHead(doc, "/blog/index.md");
  articles.push(...hrefs(doc, "main article a"));
  for (const href of hrefs(doc, 'nav[aria-label="Article pages"] a')) paths.add(href);
}
const index = await text("/blog/index.md", "text/markdown", "/blog");
const urls = articles.map(path => base + path + "/index.md");
assert.deepEqual(articleLinks(index).sort(), urls.sort());
const top = articleLinks(await text("/llms.txt", "text/plain"));
assert.equal(top.length, Math.min(10, articles.length));
assert(top.every(url => urls.includes(url)));
let figures = 0, datasets = 0;
const kinds = new Set();
for (const path of articles) {
  const doc = await html(path);
  checkHead(doc, path + "/index.md");
  const md = await text(path + "/index.md", "text/markdown", path);
  const answer = clean(doc.querySelector("article #answer"));
  assert(answer && index.includes(answer));
  assert(md.startsWith("# " + clean(doc.querySelector("article h1")) + "\n\n" + answer), path);
  assert(mdUrls(md).includes(base + "/download"));
  assert(doc.querySelector('main a[href="/download"]'));
  assert(articleLinks(md).every(url => urls.includes(url)));
  for (const title of doc.querySelectorAll("article section h2")) assert(md.includes("## " + clean(title)), path);
  for (const figure of doc.querySelectorAll("article figure[data-kind]")) {
    const title = clean(figure.querySelector("figcaption")).replace(/^Fig\. \d+ /, "");
    assert(md.includes("## " + title), path + " " + title);
    kinds.add(figure.getAttribute("data-kind"));
    figures++;
  }
  const csv = path + "/measurements.csv";
  const graph = JSON.parse(doc.querySelector('script[type="application/ld+json"]').rawText)["@graph"];
  const dataset = graph.find(item => item["@type"] === "BlogPosting").hasPart;
  if (doc.querySelector('article a[href="' + csv + '"]')) {
    assert.equal(dataset["@type"], "Dataset");
    assert.equal(dataset.name, clean(doc.querySelector("#measurements h2")));
    assert.equal(dataset.distribution.contentUrl, origin + csv);
    assert.equal(dataset.distribution.encodingFormat, "text/csv");
    assert(mdUrls(md).includes(base + csv));
    const data = await text(csv, "text/csv", path);
    const [header, ...rows] = data.split(/\r?\n/);
    assert.equal(header, "metric,percentile,milliseconds");
    assert(rows.length && rows.every(row => /^[^,]+,P\d+,\d+(\.\d+)?$/.test(row)));
    if (path === "/blog/sensay-backend-latency") {
      assert.deepEqual(rows, ["Request,P50,250", "Request,P95,475", "Request,P99,495",
        "Queue wait,P95,47.5", "Decode,P95,97.5", "Chunk inference,P95,242.5"]);
    }
    datasets++;
  } else {
    assert.equal(dataset, undefined);
    await get(csv, agents[0], 404);
  }
}
console.log("Agent checks passed", { preview, agents, articles: articles.length, figures, kinds: kinds.size, datasets, installers: installers.length });
