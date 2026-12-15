import type { StorySource } from "./types";

export const story409: StorySource = {
  id: "A409",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Personal notes",
  headline: [
    "Dictate budget comments",
    "without saying the amounts"
  ],
  summary: "Speak only the explanation you’re comfortable sharing. Stop recording before opening the figures and enter them by hand in your private budget. Check that the period and category match the comment.",
  cover: {
    type: "comparison",
    title: "An annual renewal",
    criterion: "Check",
    options: [
      {
        label: "By voice"
      },
      {
        label: "By hand in the budget"
      }
    ],
    rows: [
      {
        label: "What changed",
        values: [
          "The annual renewal landed this month.",
          "October · Memberships"
        ]
      },
      {
        label: "Evidence",
        values: [
          "Leave amounts out of the recording.",
          "September $10, October $70, renewal $60"
        ]
      },
      {
        label: "Next check",
        values: [
          "See whether the renewal repeats next month.",
          "Review the November entry."
        ]
      }
    ]
  },
  lead: "You’d like to remember why October looks expensive. The person at the next desk doesn’t need to know what you spend on memberships. Even the name of the club might give away more than you intended.",
  chapters: [
    {
      label: "Out loud",
      title: "Keep the figures out of sight",
      body: [
        "Close the statement before starting. Use a neutral scratch note and a speech service you’re comfortable using for the comment. If the event itself is sensitive, skip voice input for that line.",
        "Try “The annual renewal landed this month. Check whether it appears again next month.” Stop recording and read the words. If your app takes context from your screen or document, review those settings before opening private records."
      ]
    },
    {
      label: "In private",
      title: "Make the month explicit",
      body: [
        "Suppose the fictional budget shows $10 in September and $70 in October. A $60 annual renewal appears in October alongside the usual $10. At a private screen with recording off, put the comment beside October’s Memberships entry and replace “next month” with “November.”",
        {
          label: "Private example · Edited by hand",
          template: "October · Memberships · $70\nUsual $10 plus annual renewal $60.\nCheck November for a repeat entry."
        },
        "A $60 difference by itself wouldn’t prove where the money went. Look at the entries. If October also includes a $5 fee and a $5 credit, the total still matches. Add both to your private explanation if you want to account for every change."
      ]
    }
  ],
  cta: [
    "Cover the",
    "numbers.",
    "Read just the comment silently. Would the remaining words identify a club or an expense you meant to keep private?"
  ],
  related: [
    "A211",
    "A347"
  ]
};
