import type { StorySource } from "./types";

export const story358: StorySource = {
  id: "A358",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Accuracy tests",
  headline: [
    "Test dictation accuracy",
    "on your own writing"
  ],
  summary: "Pick a few lines you actually write, make a clean reference and dictate the same words into both apps. Keep the unedited results. Mark what changed, then repeat with the apps in reverse order before drawing a conclusion.",
  cover: {
    type: "flowchart",
    title: "A small test you can run again",
    steps: [
      {
        label: "Reference",
        detail: "Save the intended words and mark the details that matter."
      },
      {
        label: "Attempts",
        detail: "Read each line into both apps under the same conditions."
      },
      {
        label: "Differences",
        detail: "Compare each raw result with what you actually said."
      },
      {
        label: "Repeat",
        detail: "Switch from A first to B first. Look for recurring errors."
      }
    ]
  },
  lead: "At a pottery studio, “glaze the outside only” is a perfectly ordinary instruction. Lose the last word and a student may glaze both sides. A paragraph from a newspaper might never give your tools that particular opportunity.",
  chapters: [
    {
      label: "Your sample",
      title: "Build a tiny answer key",
      body: [
        "Take three recent lines you can safely reuse. Include an ordinary sentence, one term you often correct and an instruction with a condition. Replace personal details. Write down exactly how you’ll read numbers and abbreviations. Decide in advance whether a spelling variant matters.",
        "Use the same mic, room, language and target field. Note any automatic rewriting. Read each line naturally into app A and then B. If you stumble, set that pair aside and repeat it for both. You’re comparing complete apps with separate readings, so variations in your delivery still count as a limitation."
      ]
    },
    {
      label: "The record",
      title: "Keep the first result",
      body: [
        {
          label: "One pair of attempts",
          template: "Intended words —\nEssential detail —\nApp order —\nApp A automatic rewriting —\nApp A before manual edits —\nApp B automatic rewriting —\nApp B before manual edits —\nMeaning changed in A or B? —\nCorrection needed —"
        },
        "“Glaze the outside only” and “Glaze the outside” differ by one missing word. Mark that as a change in scope. A missing final period can go in a separate punctuation column.",
        "Read the set again, B first. If the missing condition follows one app across both rounds, try a fresh instruction with “only.” If it follows whichever take came second, you haven’t isolated an app difference."
      ]
    }
  ],
  cta: [
    "Bring one",
    "real line.",
    "Choose the sentence you corrected twice last week. Save the original wording before you make the next attempt."
  ],
  related: [
    "A359",
    "A175"
  ]
};
