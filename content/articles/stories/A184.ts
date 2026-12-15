import type { StorySource } from "./types";

export const story184: StorySource = {
  id: "A184",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Client briefs",
  headline: [
    "Dictate a client brief",
    "from your own notes"
  ],
  summary: "Mark what the client confirmed before you dictate. Speak the intended result, the people who need it, the constraints and the file you will deliver. Give anything still under discussion a separate line.",
  cover: {
    type: "mind-map",
    title: "The library’s request",
    topic: "A return slip",
    branches: [
      {
        label: "Goal",
        detail: "Help borrowers find the book return after hours."
      },
      {
        label: "Audience",
        detail: "First-time visitors arriving when the doors are locked."
      },
      {
        label: "Constraint",
        detail: "One side of an A6 sheet, black ink only."
      },
      {
        label: "Delivery",
        detail: "One printable PDF with a route from the main entrance."
      }
    ]
  },
  lead: "Your notes say “after hours”, “one side”, “maybe a map for the website”. The designer has an hour before starting work. If you read the page from top to bottom, the last idea sounds just as definite as the first two.",
  chapters: [
    {
      label: "The margin",
      title: "Sort the promises",
      body: [
        "Circle the words the client actually approved. Put a question mark beside the web map. If you are unsure where the slot is, ask for a confirmed route. A useful brief can name a missing fact without filling it in."
      ]
    },
    {
      label: "A spoken draft",
      title: "Begin at the locked door",
      body: [
        {
          intro: "Open a blank note. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, describe what the visitor should be able to do and release. Read the result before dictating the print requirements. Type “A6” yourself if it came out as “a six”."
        },
        {
          label: "Brief for the designer",
          template: "A first-time visitor should be able to walk from the locked main entrance to the book return using this slip alone.\nDeliver one single-sided A6 PDF in black ink. Use the route the librarian confirms before layout.\nAcceptance check — a first-time visitor can find the slot from the main door without asking staff.\nThe website map is outside this job."
        }
      ]
    },
    {
      label: "The handoff",
      title: "Define a pass",
      body: [
        "When you review the PDF, give a test reader the printout at the main door. Let them point out the slot without asking staff. If they reach the entrance again, ask which instruction sent them back. That answer is more useful to the designer than “make the directions clearer”."
      ]
    }
  ],
  cta: [
    "Underline the",
    "deliverable.",
    "Read the brief as a designer estimating the work. How many files would you quote for? The answer should be one."
  ],
  related: [
    "A188",
    "A187"
  ]
};
