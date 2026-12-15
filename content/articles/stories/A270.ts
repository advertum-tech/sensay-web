import type { StorySource } from "./types";

export const story270: StorySource = {
  id: "A270",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Interview editing",
  headline: [
    "Verify an interview quote",
    "before it becomes a headline"
  ],
  summary: "Find the original recording and listen from the interviewer’s question through the speaker’s next qualification. Check each word against the audio. If the excerpt changes the meaning, extend it, paraphrase with attribution or leave it out.",
  cover: {
    type: "flowchart",
    title: "A headline under review",
    steps: [
      {
        label: "Find the time",
        detail: "At 12:08 the draft says “We’ll open in June.”"
      },
      {
        label: "Back up",
        detail: "At 12:02 the interviewer asks about the earliest possible date."
      },
      {
        label: "Listen through",
        detail: "At 12:08 the speaker says “We could open in June if the roof is ready.”"
      },
      {
        label: "Decide",
        detail: "Keep “could” and the roof condition, or paraphrase the uncertainty."
      }
    ]
  },
  lead: "The editor’s version promises a June opening. The person who said it is waiting for a roof. Somewhere between the recording and the headline, a possibility became an announcement.",
  chapters: [
    {
      label: "The source",
      title: "Listen once without the draft",
      body: [
        "Open the original file, verify the speaker and select a range that includes the question and the next complete answer. Listen at normal speed and write what you hear before looking at the proposed quote.",
        "In this example, the interviewer asked for the earliest possible date. The speaker used “could”. Even a perfectly copied “open in June” would hide how tentative the answer was."
      ]
    },
    {
      label: "The wording",
      title: "Pick a version the recording supports",
      body: [
        "Direct quotation works if you have verified the whole sentence and have permission to publish it. “We could open in June if the roof is ready.”",
        "For a shorter version, remove the quotation marks and attribute the idea. The organizer said a June opening depended on the roof being ready. Retain the file reference, the speaker and the time range with your editorial notes.",
        "If you cannot distinguish “could” from “would”, ask for clarification or drop the disputed language. A later clarification belongs in your notes as a new statement."
      ]
    }
  ],
  cta: [
    "Test the",
    "headline.",
    "Try “June opening confirmed”. Find the word in the original that supports “confirmed”. If there isn’t one, the headline needs another pass."
  ],
  related: [
    "A265",
    "A295"
  ]
};
