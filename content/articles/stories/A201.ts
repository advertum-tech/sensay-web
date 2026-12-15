import type { StorySource } from "./types";

export const story201: StorySource = {
  id: "A201",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Essay planning",
  headline: [
    "Dictate an essay plan",
    "that gives an objection room"
  ],
  summary: "State a thesis someone could dispute. Dictate a reason and a concrete example for it, then give the strongest objection its own section. Put your response after the objection and narrow the thesis if the objection holds.",
  cover: {
    type: "mind-map",
    title: "Should the archive display reproductions?",
    topic: "Thesis — Show copies for reading and originals when the material matters.",
    branches: [
      {
        label: "Reason",
        detail: "A larger copy makes a faint margin note easier to read."
      },
      {
        label: "Objection",
        detail: "A flat copy can hide an impression pressed into the paper."
      },
      {
        label: "Response",
        detail: "Pair an enlargement with the original when the argument depends on the impression."
      },
      {
        label: "Evidence to gather",
        detail: "Compare the lettering and the impression in the same letter and its reproduction."
      }
    ]
  },
  lead: "Suppose your opening claim is “Every original letter in the exhibit should be replaced with a copy.” It sounds persuasive until a visitor asks to see the marks a pen left on the back of the paper.",
  chapters: [
    {
      label: "The argument",
      title: "Give one letter two jobs",
      body: [
        "Start an unsent note. Dictate the claim, then explain why a visitor might prefer a copy. Imagine a faded line in the margin. An enlargement could make that line readable from a comfortable distance.",
        "Now argue against yourself using the same letter. A visitor studying the pressure of the pen might need to inspect the original surface. Stop recording and place this objection immediately after the example about the margin."
      ]
    },
    {
      label: "The order",
      title: "Let the objection change the introduction",
      body: [
        {
          label: "Working outline, edited by hand",
          template: "Thesis — Use enlarged copies to help visitors read. Show originals alongside them when the material itself is evidence.\n1. Legibility — Compare the faint margin note at actual size and enlarged.\n2. Objection — Check whether the flat reproduction shows the pen impression on the reverse.\n3. Response — Explain when a paired display would let visitors examine both features.\nEvidence still needed — Observations of the same letter and its reproduction."
        },
        "The opening claim lost “every” because one display may need both objects. If the enlargement is just as hard to read, look for a better example or revise the first section. Keep proposed comparisons separate from observations you’ve made."
      ]
    }
  ],
  cta: [
    "Cover section",
    "three.",
    "Read the objection and the thesis together. Which part of the thesis addresses the missing pen impression? Look for the reason to keep the original."
  ],
  related: [
    "A057",
    "A200"
  ]
};
