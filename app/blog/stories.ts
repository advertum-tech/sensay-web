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

import { story002 } from "@/content/articles/stories/A002";
import { story039 } from "@/content/articles/stories/A039";
import { story040 } from "@/content/articles/stories/A040";
import { story035 } from "@/content/articles/stories/A035";
import { story036 } from "@/content/articles/stories/A036";
import { story366 } from "@/content/articles/stories/A366";
import { story364 } from "@/content/articles/stories/A364";
import { story316 } from "@/content/articles/stories/A316";
import { story005 } from "@/content/articles/stories/A005";
import { story007 } from "@/content/articles/stories/A007";
import { story010 } from "@/content/articles/stories/A010";
import { story011 } from "@/content/articles/stories/A011";
import { story012 } from "@/content/articles/stories/A012";
import { story099 } from "@/content/articles/stories/A099";
import { story062 } from "@/content/articles/stories/A062";
import { story110 } from "@/content/articles/stories/A110";
import { story088 } from "@/content/articles/stories/A088";
import { story041 } from "@/content/articles/stories/A041";
import { story042 } from "@/content/articles/stories/A042";
import { story045 } from "@/content/articles/stories/A045";
import { story014 } from "@/content/articles/stories/A014";
import { story022 } from "@/content/articles/stories/A022";
import { story020 } from "@/content/articles/stories/A020";
import { story021 } from "@/content/articles/stories/A021";
import { story023 } from "@/content/articles/stories/A023";
import { story030 } from "@/content/articles/stories/A030";
import { story016 } from "@/content/articles/stories/A016";
import { story017 } from "@/content/articles/stories/A017";
import { story018 } from "@/content/articles/stories/A018";
import { story313 } from "@/content/articles/stories/A313";
import { story059 } from "@/content/articles/stories/A059";
import { story079 } from "@/content/articles/stories/A079";
import { story101 } from "@/content/articles/stories/A101";
import { story091 } from "@/content/articles/stories/A091";
import { story065 } from "@/content/articles/stories/A065";
import { story140 } from "@/content/articles/stories/A140";
import { story146 } from "@/content/articles/stories/A146";
import { story138 } from "@/content/articles/stories/A138";
import { story152 } from "@/content/articles/stories/A152";
import { story155 } from "@/content/articles/stories/A155";

import { story025 } from "@/content/articles/stories/A025";
import { story026 } from "@/content/articles/stories/A026";
import { story256 } from "@/content/articles/stories/A256";
import { story239 } from "@/content/articles/stories/A239";
import { story255 } from "@/content/articles/stories/A255";
import { story254 } from "@/content/articles/stories/A254";
import { story243 } from "@/content/articles/stories/A243";
import { story257 } from "@/content/articles/stories/A257";
import { story249 } from "@/content/articles/stories/A249";
import { story245 } from "@/content/articles/stories/A245";
import { story218 } from "@/content/articles/stories/A218";
import { story219 } from "@/content/articles/stories/A219";
import { story220 } from "@/content/articles/stories/A220";
import { story226 } from "@/content/articles/stories/A226";
import { story228 } from "@/content/articles/stories/A228";
import { story229 } from "@/content/articles/stories/A229";
import { story224 } from "@/content/articles/stories/A224";
import { story033 } from "@/content/articles/stories/A033";
import { story213 } from "@/content/articles/stories/A213";
import { story177 } from "@/content/articles/stories/A177";
import { story131 } from "@/content/articles/stories/A131";
import { story118 } from "@/content/articles/stories/A118";
import { story119 } from "@/content/articles/stories/A119";
import { story120 } from "@/content/articles/stories/A120";
import { story121 } from "@/content/articles/stories/A121";
import { story122 } from "@/content/articles/stories/A122";
import { story126 } from "@/content/articles/stories/A126";
import { story125 } from "@/content/articles/stories/A125";
import { story124 } from "@/content/articles/stories/A124";
import { story123 } from "@/content/articles/stories/A123";
import { story081 } from "@/content/articles/stories/A081";
import { story044 } from "@/content/articles/stories/A044";
import { story142 } from "@/content/articles/stories/A142";
import { story148 } from "@/content/articles/stories/A148";
import { story149 } from "@/content/articles/stories/A149";
import { story141 } from "@/content/articles/stories/A141";
import { story151 } from "@/content/articles/stories/A151";
import { story145 } from "@/content/articles/stories/A145";
import { story144 } from "@/content/articles/stories/A144";
import { story157 } from "@/content/articles/stories/A157";

import { story167 } from "@/content/articles/stories/A167";
import { story158 } from "@/content/articles/stories/A158";
import { story159 } from "@/content/articles/stories/A159";
import { story164 } from "@/content/articles/stories/A164";
import { story166 } from "@/content/articles/stories/A166";
import { story171 } from "@/content/articles/stories/A171";
import { story172 } from "@/content/articles/stories/A172";
import { story174 } from "@/content/articles/stories/A174";
import { story175 } from "@/content/articles/stories/A175";
import { story161 } from "@/content/articles/stories/A161";
import { story162 } from "@/content/articles/stories/A162";
import { story163 } from "@/content/articles/stories/A163";
import { story165 } from "@/content/articles/stories/A165";
import { story169 } from "@/content/articles/stories/A169";
import { story170 } from "@/content/articles/stories/A170";
import { story173 } from "@/content/articles/stories/A173";
import { story399 } from "@/content/articles/stories/A399";
import { story398 } from "@/content/articles/stories/A398";
import { story416 } from "@/content/articles/stories/A416";
import { story368 } from "@/content/articles/stories/A368";
import { story369 } from "@/content/articles/stories/A369";
import { story370 } from "@/content/articles/stories/A370";
import { story371 } from "@/content/articles/stories/A371";
import { story372 } from "@/content/articles/stories/A372";
import { story365 } from "@/content/articles/stories/A365";
import { story358 } from "@/content/articles/stories/A358";
import { story359 } from "@/content/articles/stories/A359";
import { story374 } from "@/content/articles/stories/A374";
import { story362 } from "@/content/articles/stories/A362";
import { story046 } from "@/content/articles/stories/A046";
import { story047 } from "@/content/articles/stories/A047";
import { story048 } from "@/content/articles/stories/A048";
import { story373 } from "@/content/articles/stories/A373";
import { story378 } from "@/content/articles/stories/A378";
import { story375 } from "@/content/articles/stories/A375";
import { story049 } from "@/content/articles/stories/A049";
import { story353 } from "@/content/articles/stories/A353";
import { story338 } from "@/content/articles/stories/A338";
import { story339 } from "@/content/articles/stories/A339";
import { story340 } from "@/content/articles/stories/A340";

export const secondBatch = [bugReport, editingTime, voiceMessage, numbers, codingLoop, keyboard, handover, dialogue, timingTest, segment];
const nextBatch = [
  macDictation, windowsDictation, ubuntuDictation, gmailReply, flowAlternatives, microphoneCheck,
  firstLine, linuxOptions, holdToDictate, spokenPrompts,
];
const nextTen = [
  macDiskImage, windowsInstaller, linuxPackages, macAccess, windowsAccess,
  linuxSession, docsVoice, slackText, freePlans, crossPlatform,
];
const releaseTwo = [
  story002, story039, story040, story035, story036,
  story366, story364, story316, story005, story007,
  story010, story011, story012, story099, story062,
  story110, story088, story041, story042, story045,
  story014, story022, story020, story021, story023,
  story030, story016, story017, story018, story313,
  story059, story079, story101, story091, story065,
  story140, story146, story138, story152, story155,
];
const releaseThree = [
  story025, story026, story256, story239, story255,
  story254, story243, story257, story249, story245,
  story218, story219, story220, story226, story228,
  story229, story224, story033, story213, story177,
  story131, story118, story119, story120, story121,
  story122, story126, story125, story124, story123,
  story081, story044, story142, story148, story149,
  story141, story151, story145, story144, story157,
];
const releaseFour = [
  story167, story158, story159, story164, story166,
  story171, story172, story174, story175, story161,
  story162, story163, story165, story169, story170,
  story173, story399, story398, story416, story368,
  story369, story370, story371, story372, story365,
  story358, story359, story374, story362, story046,
  story047, story048, story373, story378, story375,
  story049, story353, story338, story339, story340,
];
const sources = [email, latency, firstDraft, ...secondBatch, recovery, office, shortcut, desktop, speech, notes, refactor, ...nextBatch, ...nextTen, ...releaseTwo, ...releaseThree, ...releaseFour];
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
