import type { StorySource } from "./types";

export const story166: StorySource = {
  id: "A166",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Corrections",
  headline: [
    "Fix one dictation mistake",
    "without starting over"
  ],
  summary: "If one replacement restores the meaning, type it in place. If several words went wrong, dictate a clean replacement in a separate note and bring back only the corrected passage. Keep the original until you’ve checked both ends of the edit.",
  cover: {
    type: "decision-tree",
    title: "How much should you replace?",
    question: "Will changing a single word restore the whole instruction?",
    yes: {
      label: "Make a small edit",
      detail: "Replace that word and reread the sentence."
    },
    no: {
      label: "Rebuild the clause",
      detail: "Dictate the damaged part separately. Check it before replacing anything."
    }
  },
  lead: "A packing slip says “Wrap the mirror in the green blanket. Leave it upright.” Your transcript says “green basket.” The second sentence is already right. Leave it where it is.",
  chapters: [
    {
      label: "One word",
      title: "Leave the rest alone",
      body: [
        "Stop the microphone and wait for the result to settle. Select only “basket” in the editable draft, type “blanket” and compare the line with the slip. Keep the period and the instruction about orientation."
      ]
    },
    {
      label: "Several words",
      title: "Use a spare note",
      body: [
        "Now suppose the entire middle reads “in the basket by the green door.” Save a copy of the draft. In a separate note, dictate “in the green blanket.” Finish recording, wait for the words and correct any errors there. Type the phrase instead if the same mistake keeps coming back.",
        "Copy just those four words without a final period. In the draft select from “in” through “door,” leaving the original period in place. Paste once. This works even if your dictation app can’t replace a selection directly."
      ]
    },
    {
      label: "The seam",
      title: "Look one word farther",
      body: [
        "Read from “mirror” through “Leave.” If you see “mirrorin” or two periods, fix the boundary by hand. Compare the rest of the paragraph with your saved copy before discarding it."
      ]
    }
  ],
  cta: [
    "Keep it",
    "upright.",
    "The last sentence should still be “Leave it upright.” Check that it survived the correction exactly once."
  ],
  related: [
    "A174",
    "A158"
  ]
};
