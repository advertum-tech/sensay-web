import catalog from "@/content/blog-catalog.json";
import { getLocalPlan, preview } from "./content";
import { macDiskImage } from "@/content/articles/stories/A063";
import { windowsInstaller } from "@/content/articles/stories/A078";
import { linuxPackages } from "@/content/articles/stories/A098";
import { macAccess } from "@/content/articles/stories/A058";
import { windowsAccess } from "@/content/articles/stories/A080";
import { linuxSession } from "@/content/articles/stories/A100";
import { docsVoice } from "@/content/articles/stories/A019";
import { slackText } from "@/content/articles/stories/A015";
import { freePlans } from "@/content/articles/stories/A037";
import { crossPlatform } from "@/content/articles/stories/A038";
import { firstLine } from "@/content/articles/stories/A001";
import { holdToDictate } from "@/content/articles/stories/A003";
import { macDictation } from "@/content/articles/stories/A004";
import { windowsDictation } from "@/content/articles/stories/A006";
import { linuxOptions } from "@/content/articles/stories/A008";
import { ubuntuDictation } from "@/content/articles/stories/A009";
import { gmailReply } from "@/content/articles/stories/A013";
import { spokenPrompts } from "@/content/articles/stories/A024";
import { flowAlternatives } from "@/content/articles/stories/A034";
import { microphoneCheck } from "@/content/articles/stories/A043";
import { codingLoop } from "@/content/articles/stories/A027";
import { email } from "@/content/articles/stories/A028";
import { firstDraft } from "@/content/articles/stories/A029";
import { bugReport } from "@/content/articles/stories/A032";
import { voiceMessage } from "@/content/articles/stories/A056";
import { recovery } from "@/content/articles/stories/A139";
import { numbers } from "@/content/articles/stories/A160";
import { segment } from "@/content/articles/stories/A168";
import { speech } from "@/content/articles/stories/A176";
import { handover } from "@/content/articles/stories/A197";
import { dialogue } from "@/content/articles/stories/A203";
import { refactor } from "@/content/articles/stories/A227";
import { notes } from "@/content/articles/stories/A262";
import { keyboard } from "@/content/articles/stories/A317";
import { desktop } from "@/content/articles/stories/A354";
import { editingTime } from "@/content/articles/stories/A360";
import { timingTest } from "@/content/articles/stories/A361";
import { shortcut } from "@/content/articles/stories/A363";
import { latency } from "@/content/articles/stories/A420";
import { office } from "@/content/articles/stories/A421";

export const secondBatch = [bugReport, editingTime, voiceMessage, numbers, codingLoop, keyboard, handover, dialogue, timingTest, segment];
const nextBatch = [
  macDictation, windowsDictation, ubuntuDictation, gmailReply, flowAlternatives, microphoneCheck,
  firstLine, linuxOptions, holdToDictate, spokenPrompts,
];
const nextTen = [
  macDiskImage, windowsInstaller, linuxPackages, macAccess, windowsAccess,
  linuxSession, docsVoice, slackText, freePlans, crossPlatform,
];
const sources = [email, latency, firstDraft, ...secondBatch, recovery, office, shortcut, desktop, speech, notes, refactor, ...nextBatch, ...nextTen];
const planById = new Map((getLocalPlan() ?? catalog).map(row => [row.id, row]));
export const showBlogLink = preview || sources.some(item => item.status === "published");

export function getStories(root = "/blog") {
  return sources.filter(item => preview || item.status === "published").map((draft) => {
    const row = planById.get(draft.id);
    if (!row || (row.edition !== "balanced" && row.edition !== "editorial")) {
      throw new Error("Missing article layout for " + draft.id);
    }
    const { edition, slug, title } = row;
    // Keep the catalog artwork even when a story opens with a scene.
    const openingFigure = draft.coverPlacement === "afterFirstChapter" ? null : draft.cover;
    const chapters = draft.chapters.map((chapter, i) => i === 0 && !openingFigure
      ? { ...chapter, body: [...chapter.body, { figure: draft.cover }] }
      : chapter);
    const types = [...(openingFigure ? [openingFigure.type] : []), ...chapters.flatMap(chapter =>
      chapter.body.flatMap(block => typeof block !== "string" && "figure" in block ? [block.figure.type] : []))];
    if (types.join() !== row.figures.join()) {
      throw new Error("Check article figures against the plan for " + draft.id);
    }
    const words = [draft.lead, draft.summary, ...draft.chapters.flatMap(c =>
      c.body.map(b => typeof b === "string" ? b : "quote" in b ? b.quote : "template" in b ? b.template
        : "intro" in b ? b.intro + " " + b.label + (b.outro ?? ".") : ""))]
      .join(" ").trim().split(/\s+/).length;

    const publishedAt = draft.status === "published" ? draft.publishedAt : undefined;
    const updatedAt = draft.status === "published" ? draft.updatedAt : undefined;
    if ([publishedAt, updatedAt].some(value => value !== undefined && !Number.isFinite(Date.parse(value))) ||
        (publishedAt && updatedAt && Date.parse(updatedAt) < Date.parse(publishedAt))) {
      throw new Error("Check publication dates for " + draft.id);
    }
    return {
      ...draft, chapters, openingFigure, publishedAt, updatedAt, edition, slug, title, types, href: root + "/" + slug,
      minutes: Math.ceil(words / 200),
    } as const;
  });
}

export type Story = ReturnType<typeof getStories>[number];
