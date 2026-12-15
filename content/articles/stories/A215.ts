import type { StorySource } from "./types";

export const story215: StorySource = {
  id: "A215",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Research writing",
  headline: [
    "Dictate an abstract",
    "from a completed paper"
  ],
  summary: "Open your final draft at the research question, method and results. Speak one sentence from each in your own words. Carry over the sample, units and limits of the finding, then trace each claim back to the paper.",
  cover: {
    type: "anatomy",
    title: "A reading-room study",
    labels: [
      "Purpose",
      "Method",
      "Result"
    ],
    examples: [
      {
        label: "In the draft",
        parts: [
          "Describe use of window seats.",
          "Count occupied window seats out of 12 at noon on five weekdays.",
          "Daily counts were 9, 8, 10, 7 and 9."
        ]
      },
      {
        label: "In the abstract",
        parts: [
          "We examined midday use of window seats.",
          "We checked 12 seats at noon on five weekdays.",
          "Between 7 and 10 seats were occupied at each check."
        ]
      }
    ]
  },
  lead: "“Readers prefer natural light.” It sounds like the finding you wanted. Suppose the only table in your paper records how many chairs by a window had someone in them.",
  chapters: [
    {
      label: "Source passages",
      title: "Say what you actually counted",
      body: [
        "Keep a note beside the completed paper. Start with the aim in the introduction. For the method, look at the table heading and dictate the sampling schedule. Stop after “five weekdays” and check that all five entries are still in the final data.",
        "Read the smallest and largest counts silently. Speak the range as a sentence. Count seats, even if you remember seeing the same person twice. There’s no way to count distinct visitors from those five totals.",
        {
          label: "Example abstract · Edited by hand",
          template: "We examined midday use of window seats in one reading room. We checked 12 window seats at noon on five weekdays. At each check, 7 to 10 seats were occupied."
        }
      ]
    },
    {
      label: "Claim check",
      title: "What would it take to say “prefer”?",
      body: [
        "There are no counts for the interior seats, no record of which chairs were available when people arrived and no answers about why they sat there. Even five full rows of window seats wouldn’t establish a preference for light.",
        "If your paper includes a separate survey, return to its results before adding a sentence about motives. Identify who answered and how many gave that reason. Keep the two samples distinct."
      ]
    }
  ],
  cta: [
    "Read the",
    "table heading.",
    "Cover your abstract’s last sentence and dictate a replacement using only the table and its heading. Which words did you lose?"
  ],
  related: [
    "A216",
    "A207"
  ]
};
