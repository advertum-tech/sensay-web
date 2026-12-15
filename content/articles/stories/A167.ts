import type { StorySource } from "./types";

export const story167: StorySource = {
  id: "A167",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Speaking style",
  headline: [
    "Speak freely or read aloud",
    "when you dictate?"
  ],
  summary: "Speak freely when the idea is yours to shape. Read from a source when the wording has to survive, then compare the result word for word. If you already have selectable approved text, copying it usually saves a check for recognition errors.",
  cover: {
    type: "comparison",
    title: "Two jobs at a print shop",
    criterion: "Check",
    options: [
      {
        label: "A draft in your own words"
      },
      {
        label: "An approved line on paper"
      }
    ],
    rows: [
      {
        label: "Start",
        values: [
          "Look at the print and name the effect you want.",
          "Put the original where you can follow it."
        ]
      },
      {
        label: "Say",
        values: [
          "Explain the change as you would to the printer.",
          "Read one complete line at a comfortable pace."
        ]
      },
      {
        label: "Accept",
        values: [
          "The printer knows what to change and what to leave alone.",
          "Every word, mark and capital matches the source."
        ]
      }
    ]
  },
  lead: "A poster has a photograph at the top and a line of small type at the bottom. You want more contrast in the photograph. The artist has already signed off on the credit. Those two lines of feedback deserve different treatment.",
  chapters: [
    {
      label: "The picture",
      title: "Look away from the words",
      body: [
        "Open a blank note and start dictation. Look at the poster. Tell the printer what bothers you. You might get “The boat gets lost in the sky. Could we darken the sail and keep the water as it is?”",
        "Stop and read the request. Would the printer know which part to darken? If so, a different verb in the transcript matters less than a missing reference to the water."
      ]
    },
    {
      label: "The credit",
      title: "Keep your place on the paper",
      body: [
        "Suppose the paper says “Woodcut by Ana del Sol.” Start a new line in the note, dictate the credit and stop. Check each word against the paper, including the lowercase “del” and the final period. Make any corrections by hand.",
        "Now imagine the artist has sent the credit in an email. Copy the approved line directly and check it in the layout. You can still dictate the accompanying request about the sail."
      ]
    }
  ],
  cta: [
    "Cover up",
    "the photograph.",
    "Can someone follow the change from your note alone? Uncover the credit and compare it with the original one last time."
  ],
  related: [
    "A161",
    "A169"
  ]
};
