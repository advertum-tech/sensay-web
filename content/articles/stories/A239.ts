import type { StorySource } from "./types";

export const story239: StorySource = {
  id: "A239",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Prompt writing",
  headline: [
    "Dictate constraints",
    "an assistant can check"
  ],
  summary: "Name the result you need, the shortcut you want to rule out and a concrete test for the answer. Say what should happen when the requirements cannot all be met. Review numbers and negatives in the transcript.",
  cover: {
    type: "anatomy",
    title: "Three parts of a limit",
    labels: [
      "Required",
      "Constraint",
      "Check"
    ],
    examples: [
      {
        label: "Workshop",
        parts: [
          "Seat 18 people in groups of six.",
          "Keep the stage empty.",
          "Show three groups of six on the floor."
        ]
      },
      {
        label: "Rain plan",
        parts: [
          "Seat 18 under cover.",
          "Keep the doorway clear.",
          "If only 16 fit, report two missing seats."
        ]
      }
    ]
  },
  lead: "Imagine you’re arranging a printmaking workshop. “Fit everyone in” sounds clear until you notice a proposed table on the stage. That’s where the instructor needs to demonstrate the press.",
  chapters: [
    {
      label: "Requirements",
      title: "Say what would make a plan unusable",
      body: [
        "Open a blank note and start your usual voice typing shortcut. Say “Arrange eighteen participants in groups of six on the main floor. Keep the stage empty for the demonstration.” Stop and read back the word “empty.”",
        "Add the check in a second take. “List the number of people at each table. If the floor cannot hold three tables of six, report the shortfall.” Give the assistant the actual floor capacity if you know it. Otherwise ask what information it needs."
      ]
    },
    {
      label: "A competing limit",
      title: "Let the answer be a shortfall",
      body: [
        "For an outdoor version, suppose you can change group sizes but everyone needs shelter. Replace the floor instructions with “Seat eighteen under cover. Keep the doorway clear. There are sixteen usable covered seats. Report how many seats are missing.”",
        "Two seats are missing. A plan that puts two people in the doorway reaches eighteen by breaking the other rule. If you see that answer, point to the exact rule it violated before trying another layout."
      ]
    }
  ],
  cta: [
    "Try one",
    "fewer seat.",
    "Change sixteen to fifteen usable seats. The answer should now report three missing seats and still leave the doorway open."
  ],
  related: [
    "A243",
    "A160"
  ]
};
