import type { Story } from "@/app/blog/stories";
import type { FigureData } from "@/app/blog/_figures/types";
import { beta, downloadSummary, facts, platforms, productSummary } from "./product";

type LinkFor = (path: string) => string;

function figure(data: FigureData, level = "###") {
  function lines() {
    switch (data.type) {
      case "anatomy":
        return data.examples.flatMap(example => [
          "", "**" + example.label + "**", "",
          ...data.labels.map((label, i) => "- " + label + " — " + example.parts[i]),
        ]);
      case "flowchart":
        return data.steps.map((step, i) => (i + 1) + ". " + step.label + " — " + step.detail);
      case "decision-tree":
        return [data.question, "", ...(["yes", "no"] as const).map(key =>
          "- " + (key === "yes" ? "Yes" : "No") + " — " + data[key].label + ". " + data[key].detail)];
      case "comparison": {
        const row = (cells: string[]) => "| " + cells.map(cell => cell.replaceAll("|", "\\|")).join(" | ") + " |";
        return [row([data.criterion, ...data.options.map(option => option.label)]), "| --- | --- | --- |",
          ...data.rows.map(item => row([item.label, ...item.values]))];
      }
      case "before-after":
        return [data.before, data.after].flatMap(item => ["**" + item.label + "**", "", item.text, ""]);
      case "mind-map":
        return [data.topic, "", ...data.branches.map(branch => "- " + branch.label + " — " + branch.detail)];
      case "data-chart":
        return [...data.points.map(point => "- " + point.label + " — " + point.value + " " + data.unit),
          "", data.source, "", data.scope];
      case "architecture":
        return [
          "- " + data.from.label + " — " + data.from.detail, "- " + data.to.label + " — " + data.to.detail,
          "- " + data.from.label + " → " + data.to.label + " — " + data.request,
          "- " + data.to.label + " → " + data.from.label + " — " + data.response,
        ];
    }
  }
  return [level + " " + data.title, "", ...lines()].join("\n").trim();
}

function link(name: string, url: string) {
  return "[" + name.replaceAll("]", "\\]") + "](" + url + ")";
}

export function storyLink(story: Story, url: LinkFor) {
  return "- " + link(story.title, url(story.href + "/index.md"));
}

// Share the readable body, including diagrams, without navigation or recommendations.
export function storyBody(story: Story, stories: Story[], url: LinkFor) {
  const sections: string[] = [];
  if (story.openingFigure) sections.push(figure(story.openingFigure, "##"));
  sections.push(story.lead);
  for (const chapter of story.chapters) {
    sections.push("## " + chapter.title);
    for (const block of chapter.body) {
      if (typeof block === "string") sections.push(block);
      else if ("quote" in block) sections.push(block.quote.replace(/^/gm, "> "));
      else if ("template" in block) sections.push("**" + block.label + "**", "```text\n" + block.template + "\n```");
      else if ("figure" in block) sections.push(figure(block.figure));
      else if ("image" in block) sections.push("!" + link(block.alt, url(block.image)), block.caption);
      else {
        const target = "storyId" in block ? stories.find(item => item.id === block.storyId) : undefined;
        const href = "link" in block ? block.link : target && target.href + "/index.md";
        const phrase = href ? link(block.label, url(href)) : block.label;
        sections.push(block.intro + " " + phrase + (block.outro ?? "."));
      }
    }
  }
  if (story.dataset) {
    sections.push("## " + story.dataset.title, story.dataset.scope,
      link("Download the readings (CSV)", url(story.href + "/measurements.csv")));
  }
  return sections;
}

export function storyMarkdown(story: Story, stories: Story[], url: LinkFor) {
  const sections = [
    "# " + story.headline.join(" "), story.summary,
    ["Sensay team", story.topic, story.publishedAt, story.updatedAt && "Updated " + story.updatedAt].filter(Boolean).join(" · "),
    link("Read on Sensay", url(story.href)),
    ...storyBody(story, stories, url),
    "## " + story.cta[0] + " " + story.cta[1], story.cta[2],
    link("Download Sensay", url("/download")), "## Keep reading",
  ];
  const related = story.related.flatMap(id => {
    const item = stories.find(candidate => candidate.id === id && id !== story.id);
    return item ? [storyLink(item, url)] : [];
  });
  sections.push([...related, "- " + link("All stories", url("/blog/index.md"))].join("\n"));
  return sections.join("\n\n");
}

export function factsMarkdown(url: LinkFor) {
  return ["# What is Sensay?", productSummary, ...facts.flatMap(([label, text]) => ["## " + label, text]),
    link("Download Sensay", url("/download.md")), link("Product facts on Sensay", url("/facts"))].join("\n\n");
}

export function downloadsMarkdown(url: LinkFor) {
  return ["# Download Sensay", downloadSummary, beta, ...platforms.flatMap(platform => [
    "## " + platform.name + " " + platform.version, platform.help,
    platform.files.map(file => "- " + link([platform.name, file.label, file.arch, file.format].join(" · "), file.url)).join("\n"),
  ]), link("Download page on Sensay", url("/download"))].join("\n\n");
}
