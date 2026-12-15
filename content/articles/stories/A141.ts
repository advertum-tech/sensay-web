import type { StorySource } from "./types";

export const story141: StorySource = {
  id: "A141",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Duplicate text",
  headline: [
    "Why did my dictation",
    "appear twice?"
  ],
  summary: "Save the current draft before deleting anything. Compare the duplicated passage with the matching transcript and the number of attempts. One clean transcript and two copies in the field point toward delivery or a second input tool.",
  cover: {
    type: "decision-tree",
    title: "Find the second copy",
    question: "Does one transcript already contain the duplicate?",
    yes: {
      label: "Compare the audio",
      detail: "Keep the recording if available. Compare the words with the audio."
    },
    no: {
      label: "Trace both copies",
      detail: "Count attempts. If one clean row produced two copies, check paste and other tools."
    }
  },
  lead: "Your draft says “The gate opens at five. The gate opens at six.” You remember saying five once and correcting it to six. Undo might take the correction with it.",
  chapters: [
    {
      label: "Preserve the edit",
      title: "Count three different things",
      body: [
        "Save a separate copy of the draft, including edits. Count the copies in the document, the matching attempts in your dictation history if available and the occurrences within each transcript. Inspect the timestamps before assuming two similar rows belong to one press.",
        "If you find two attempts, check whether you recorded again while waiting or retried a request. A second attempt alone doesn’t prove two insertions. If a single transcript already repeats the line, compare its audio if you can."
      ]
    },
    {
      label: "A clean attempt",
      title: "Remove one input path at a time",
      body: [
        "For a single correct transcript, recall whether you pasted manually while text was still arriving. In a blank note, run one dictation with only one input tool listening. Say “Open the side gate,” stop and wait for completion without pasting. Count the results.",
        "If the duplicate disappears, repeat the test in a blank draft in the original app. Check for a second listening utility or a shared shortcut. If history is unavailable, you can still perform these tests, but you can’t establish what the original tool returned."
      ]
    }
  ],
  cta: [
    "Keep the",
    "right time.",
    "Confirm the gate schedule against your source. In the saved working copy, retain the corrected line and remove only the extra one."
  ],
  related: [
    "A091",
    "A151"
  ]
};
