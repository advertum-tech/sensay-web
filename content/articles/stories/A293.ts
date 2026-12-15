import type { StorySource } from "./types";

export const story293: StorySource = {
  id: "A293",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Podcast editing",
  headline: [
    "Check generated show notes",
    "against a podcast transcript"
  ],
  summary: "Give the generator an approved transcript with times. Check each guest’s name against the introduction and credits, play every chapter start in the published cut and open each proposed link. Replace unsupported details before publishing.",
  cover: {
    type: "before-after",
    title: "At 08:40 in the final cut, Jo Yun (as credited) describes meaningful sounds in captions and cites W3C Captions/Subtitles.",
    before: {
      label: "Illustrative generator draft",
      text: "08:10 — Joe Young shares a free captioning tool."
    },
    after: {
      label: "Edited by hand",
      text: "08:40 — Jo Yun explains why captions include meaningful sounds. Resource — W3C Captions/Subtitles."
    }
  },
  lead: "A listener follows a chapter marker and hears half a minute about a missing suitcase. Suppose the notes were generated from a rough cut before a 30-second opening story was added.",
  chapters: [
    {
      label: "Generation",
      title: "Give the tool a source it can quote back",
      body: [
        {
          intro: "Use a text assistant such as ChatGPT only for material cleared for that service. Follow",
          link: "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt",
          label: "OpenAI’s guidance on giving clear instructions",
          outro: ". Try this fictional transcript first. Paste the request and excerpt together."
        },
        {
          label: "Show notes request",
          template: "Write one sentence describing the episode excerpt. Add a chapter time, guest name and resource title. Quote the supporting words separately. Leave out URLs unless supplied.\n\n00:04 Host — Welcome, Jo Yun.\n08:10 Jo Yun — Captions include meaningful sounds. Think of a doorbell you can’t see. I’ve linked the W3C Captions/Subtitles page."
        }
      ]
    },
    {
      label: "Verification",
      title: "Keep a claim only if it survives three checks",
      body: [
        "Imagine a draft that reads “08:10 — Joe Young shares a free captioning tool.” The credit sheet and introduction both say Jo Yun. The rough transcript has 08:10, but playback of the final cut puts the first word of the segment at 08:40.",
        {
          intro: "Open the resource listed by the producer. The",
          link: "https://www.w3.org/WAI/media/av/captions/",
          label: "W3C Captions/Subtitles page",
          outro: " explains captions and gives examples. The excerpt makes no offer of a free tool. Remove that promise and use the exact title and verified address."
        },
        {
          label: "Publication copy · Edited by hand",
          template: "08:40 — Jo Yun explains why captions include meaningful sounds such as a doorbell outside the frame.\nResource — W3C Captions/Subtitles"
        },
        "Attach the checked address to the resource title in your editor. If there was another cut later, check the later markers individually. The 30-second adjustment only explains the segment you replayed."
      ]
    }
  ],
  cta: [
    "Open the",
    "listener preview.",
    "Start at the chapter link and listen for the first mention of captions. Does the resource link open the page Jo named?"
  ],
  related: [
    "A260",
    "A286"
  ]
};
