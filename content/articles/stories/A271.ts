import type { StorySource } from "./types";

export const story271: StorySource = {
  id: "A271",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Meeting minutes",
  headline: [
    "Was that a decision",
    "or just a suggestion?"
  ],
  summary: "Record the option people discussed and the words that settled it separately. Look for an explicit outcome from whoever can decide, including any conditions. When the evidence stops at a suggestion, keep the item open.",
  cover: {
    type: "comparison",
    title: "Two lines about the library entrance",
    criterion: "Check",
    options: [
      {
        label: "Suggestion"
      },
      {
        label: "Decision"
      }
    ],
    rows: [
      {
        label: "Words",
        values: [
          "10:12 Pat says “Could we use the side door all summer?”",
          "12:40 The site manager says “Use the side door this Saturday only.”"
        ]
      },
      {
        label: "Scope",
        values: [
          "All summer was proposed.",
          "One Saturday was approved."
        ]
      },
      {
        label: "Minutes",
        values: [
          "Summer access remains open for discussion.",
          "Record the single date and the manager’s confirmation."
        ]
      }
    ]
  },
  lead: "Imagine turning up at the side door on Monday with a delivery. Your copy of the minutes says “Side entrance for summer.” The door is locked.",
  chapters: [
    {
      label: "The wording",
      title: "Find what survived the discussion",
      body: [
        "In this example the site manager has authority over deliveries. Read the two lines in order. The manager accepted a different duration. Neither a show of enthusiasm for Pat’s idea nor a later discussion of signs extends that duration.",
        "Write “Use the side entrance for deliveries this Saturday only, confirmed by the site manager at 12:40.” Copy the actual date from the meeting record once you verify which Saturday was meant. Keep the summer proposal in a separate open-items section."
      ]
    },
    {
      label: "The limit",
      title: "What if the answer was conditional?",
      body: [
        "Try a second ending. “We can use it if the caretaker confirms access.” Now search for the confirmation. Without it, record the condition as outstanding. If the group uses a vote, find the recorded result instead of substituting one person’s enthusiasm.",
        "A confirmed decision can still leave a task unassigned. Nothing here tells us who is putting a sign on the front door."
      ]
    }
  ],
  cta: [
    "Write the",
    "Monday answer.",
    "Can a driver use the side door next Monday based on this record? The Saturday approval gives no answer for Monday."
  ],
  related: [
    "A261",
    "A262"
  ]
};
