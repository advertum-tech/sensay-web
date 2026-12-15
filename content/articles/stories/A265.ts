import type { StorySource } from "./types";

export const story265: StorySource = {
  id: "A265",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Interview summaries",
  headline: [
    "Summarize an interview",
    "in three traceable points"
  ],
  summary: "Write one claim per point, attach a short verified quotation and give its location in the original. Check each claim against the surrounding exchange. Keep the participant’s experience separate from your interpretation.",
  cover: {
    type: "flowchart",
    title: "From a checked transcript to a summary",
    steps: [
      {
        label: "Locate",
        detail: "Mark the words about access, hours and a possible change."
      },
      {
        label: "Select",
        detail: "Keep a short quotation and its time for each claim."
      },
      {
        label: "Write",
        detail: "Name the participant and preserve conditions such as “if”."
      },
      {
        label: "Challenge",
        detail: "Ask a colleague to find evidence for each sentence."
      }
    ]
  },
  lead: "A researcher sends you a one-line finding. “Customers want later hours.” You open the only interview behind it. The participant works late on Wednesdays and can already visit on Thursdays.",
  chapters: [
    {
      label: "The evidence",
      title: "Keep the inconvenient sentence",
      body: [
        "Imagine a checked transcript from a tool library. At 02:10 P07 says “I can walk there in five minutes.” At 05:42 they say “I miss closing on Wednesdays, but Thursdays work.” At 08:03 they add “I’d borrow a drill if I could return it on a Sunday.”",
        "A headline about longer opening hours would lose both the exception and the condition. Give each point its own line. Include the recording identifier so the numbers work outside this document.",
        {
          label: "Brief for interview TL-07",
          template: "TL-07 · P07 · times from the original recording, minutes and seconds\n\nAccess — P07 can reach the library on foot in five minutes. “I can walk there in five minutes.” 02:10\nHours — Wednesday closing is a problem for P07. “I miss closing on Wednesdays, but Thursdays work.” 05:42\nPossible loan — Borrowing a drill depends on Sunday returns. “I’d borrow a drill if I could return it on a Sunday.” 08:03"
        }
      ]
    },
    {
      label: "The review",
      title: "Trade places with the reader",
      body: [
        "Open the passage at 05:42. Try shortening the quotation to “Thursdays work.” The shorter version proves the exception and loses the evidence about Wednesday. Check that the selected words support the entire claim before handing the brief over.",
        "For an interpretation such as “test a Sunday drop box”, add a separate line headed Researcher’s proposal. Nothing in the source says that P07 requested a box."
      ]
    }
  ],
  cta: [
    "Challenge the",
    "plural.",
    "Search your summary for “customers”. Can one interview support that word? Name P07 wherever you have evidence from P07 alone."
  ],
  related: [
    "A268",
    "A270"
  ]
};
