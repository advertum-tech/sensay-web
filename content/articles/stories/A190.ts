import type { StorySource } from "./types";

export const story190: StorySource = {
  id: "A190",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Weekly review",
  headline: [
    "Dictate a weekly review",
    "that changes Monday’s list"
  ],
  summary: "Compare last week’s list with the work you finished. Dictate one result, one unfinished item and the first action worth carrying forward. Before putting a task back on the calendar, say what would let you start it this time.",
  cover: {
    type: "anatomy",
    title: "From Friday to Monday",
    labels: [
      "Finished",
      "Still open",
      "First priority"
    ],
    examples: [
      {
        label: "The studio",
        parts: [
          "Photographed all six bowls.",
          "The shop listing lacks dimensions.",
          "Monday at the studio, measure the rims before opening the shop editor."
        ]
      },
      {
        label: "The garden",
        parts: [
          "Cleared the beds along the fence.",
          "I haven’t bought seeds for the shaded bed.",
          "Check the hours of sun on Saturday before choosing a variety."
        ]
      }
    ]
  },
  lead: "“List the bowls” is on your calendar for the third Friday in a row. You took the photos two weeks ago. The next useful thing you can do involves a ruler.",
  chapters: [
    {
      label: "The old list",
      title: "Find the last visible result",
      body: [
        "Look at last Friday’s plan before starting a new note. Open the photo folder. Are there six usable pictures? If so, dictate “All six bowls have photos.” Leave “worked on the shop” out of the review. It gives you nothing to check."
      ]
    },
    {
      label: "The stuck item",
      title: "Finish the sentence with “because”",
      body: [
        "Say “I can’t list them yet because I need the rim measurements.” Listen for a missing object, decision or person. If the answer is simply “I haven’t got around to it”, decide whether the task still deserves a slot.",
        "I’d keep the measurements and drop a tentative plan to photograph the same bowls against another background. If a buyer actually requested a second angle, that changes the choice."
      ]
    },
    {
      label: "The calendar",
      title: "Move one action",
      body: [
        "Use the dictated words as a draft. Write the next entry as “Monday, studio — measure all six rims and put the numbers beside the photos.” Remove the older duplicate reminders once you have checked what you still need."
      ]
    }
  ],
  cta: [
    "Read Monday’s",
    "first entry.",
    "What would you pick up first? If the answer is still “my laptop”, make sure the task names the measurements you need."
  ],
  related: [
    "A178",
    "A404"
  ]
};
