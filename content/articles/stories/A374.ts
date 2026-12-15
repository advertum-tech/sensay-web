import type { StorySource } from "./types";

export const story374: StorySource = {
  id: "A374",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Speed claims",
  headline: [
    "How to compare dictation apps",
    "after the speed demo"
  ],
  summary: "Find out where the demo starts and stops its clock. For a purchase decision, time the same task in both apps through review and correction. Record failures and setup separately so a quick preview doesn’t win by skipping part of the job.",
  cover: {
    type: "comparison",
    title: "What did the clock include?",
    criterion: "Check",
    options: [
      {
        label: "A demo might show"
      },
      {
        label: "Your comparison"
      }
    ],
    rows: [
      {
        label: "Starting point",
        values: [
          "A model already running",
          "The same ready state in each app"
        ]
      },
      {
        label: "Finish",
        values: [
          "First words on screen",
          "Checked text in the intended field"
        ]
      },
      {
        label: "Attempts",
        values: [
          "A selected clip",
          "Every trial, including retries"
        ]
      }
    ]
  },
  lead: "A caption appears almost as soon as the presenter speaks. The clip cuts away before you can see whether the caption makes it into the document. How much time would that save you on a page of auction listings?",
  chapters: [
    {
      label: "Audit the claim",
      title: "Look for the missing part of the job",
      body: [
        "Pause the demo. Is it processing an existing file or listening live? Is the timer measuring the first visible word, a completed transcript or the whole entry? If the clip doesn’t say, leave the claim out of your calculation."
      ]
    },
    {
      label: "A fair trial",
      title: "Finish a listing in each tool",
      body: [
        "Prepare three short descriptions with known lot numbers and conditions. Use one computer, mic, connection and draft form. Keep each app ready to record. Measure from starting dictation to the moment the correct listing is ready to save. Include time spent rereading and fixing it. Track one-time setup apart from these runs.",
        "Try “Lot twelve, two cups, one chipped rim.” If “chipped” is missing, keep the clock running through the repair. If you start over, note the retry and include the elapsed time. Mark abandoned entries as unfinished."
      ]
    },
    {
      label: "Your decision",
      title: "Swap the order",
      body: [
        "Repeat the same set with the other tool going first. Look at completed listings, then compare times for matching pairs. If the earlier preview still leaves you correcting each condition, a slower preview may get you to Save sooner. When the lead changes with the order, call it inconclusive."
      ]
    }
  ],
  cta: [
    "Replay the",
    "last second.",
    "Find the last action you still have to perform after the demo ends. Add it to the finish line for your own trial."
  ],
  related: [
    "A361",
    "A362"
  ]
};
