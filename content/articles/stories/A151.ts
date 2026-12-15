import type { StorySource } from "./types";

export const story151: StorySource = {
  id: "A151",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  updatedAt: "2026-12-15T16:23:33Z",
  topic: "Repeated phrases",
  headline: [
    "Why speech recognition",
    "repeats a phrase"
  ],
  summary: "When a phrase repeats inside one transcript, compare it with the original audio at that point. A phrase heard once but printed several times points to the transcription process. Without the original recording, you can test the pattern but cannot prove what happened.",
  cover: {
    type: "decision-tree",
    title: "A loop inside one transcript",
    question: "If the original audio is available, do you hear the phrase repeat?",
    yes: {
      label: "Listen for the source",
      detail: "Check for a spoken restart or another audible source."
    },
    no: {
      label: "Compare results",
      detail: "If it’s clear and spoken once, compare the same clip with a fresh result when permitted."
    }
  },
  lead: "“The trail bends by the mill, by the mill, by the mill, then crosses a bridge.” A broken record in the middle of a paragraph calls for a closer listen than two complete paragraphs pasted one after the other.",
  chapters: [
    {
      label: "The original",
      title: "Follow the sentence past the mill",
      body: [
        {
          intro: "Save your draft and the untouched transcript separately. First confirm that the repetition appears inside a single recognition result. If it appears only in the document, check",
          storyId: "A141",
          label: "how a second copy arrived"
        },
        "Play the original from a few words before the bend through “bridge,” if your tool allows it. Count the audible mentions. A second voice, your own restart or audio playing in the room could account for more than one. If the clip is unclear, mark the count unknown."
      ]
    },
    {
      label: "A comparison",
      title: "Keep the bridge in the test",
      body: [
        "For one clear mention, transcribe the saved clip again if available and permitted. Keep the first text for comparison. If the count changes on identical audio, the two runs produced different text. That still doesn’t identify a particular model fault.",
        "Without that clip, make a fresh short recording with the same phrase and the bridge. If it comes back clean, note the conditions that changed, including the length. A new success cannot settle the old case."
      ]
    }
  ],
  cta: [
    "Read past",
    "the repair.",
    "After removing extra words in your working copy, make sure the trail still crosses the bridge. Keep any deliberate repetition you heard."
  ],
  related: [
    "A145",
    "A141"
  ]
};
