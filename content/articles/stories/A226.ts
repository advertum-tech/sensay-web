import type { StorySource } from "./types";

export const story226: StorySource = {
  id: "A226",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Interface bugs",
  headline: [
    "Describe a UI bug",
    "to a coding assistant by voice"
  ],
  summary: "Dictate the view, the steps and what overlaps or disappears. Give the assistant a visible pass condition. Include the viewport dimensions and a second case when they help locate the problem.",
  cover: {
    type: "anatomy",
    title: "Two views of the same invoice",
    labels: [
      "Reproduce",
      "Expected",
      "Observed"
    ],
    examples: [
      {
        label: "Narrow",
        parts: [
          "Open invoice preview at 390 × 844 CSS pixels. Expand Notes.",
          "The full total stays visible.",
          "The Notes panel covers the last two digits."
        ]
      },
      {
        label: "Wide",
        parts: [
          "Repeat at 1024 × 844 with the same invoice.",
          "The full total stays visible.",
          "All digits remain visible."
        ]
      }
    ]
  },
  lead: "An invoice for $42.18 suddenly looks like $42. You could ask the assistant to fix rounding and send it looking through arithmetic for an hour. First, collapse the panel next to the total.",
  chapters: [
    {
      label: "What moved?",
      title: "Narrate the screen like a radio broadcast",
      body: [
        "For this example, the cents reappear when Notes closes. Open a scratch prompt and speak the sequence slowly enough to distinguish the label “Notes” from the contents of the note. Finish with the obstruction you can see.",
        "Enter the measured viewport and amount by hand. Keep the same invoice, zoom and scroll position for the wider view. If the cents are missing even with Notes closed, report that observation instead. You’ve lost your evidence for an overlap."
      ]
    },
    {
      label: "The handoff",
      title: "Ask for a check in both views",
      body: [
        "A cropped screenshot of a dummy invoice can help if your tool accepts images. Attach it separately and say which state it shows. Leave the reproduction steps in the prompt so someone can reach that state.",
        "Append “Please investigate why this happens. Verify that every digit of $42.18 remains visible with Notes open and closed at both widths.” Review the dollar sign and decimal point before sending. Mark any view you couldn’t test."
      ]
    }
  ],
  cta: [
    "Cover the",
    "picture.",
    "Read the prompt without looking at the screen. Could you open the right panel and tell the moment the problem starts?"
  ],
  related: [
    "A220",
    "A025"
  ]
};
