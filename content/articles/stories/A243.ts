import type { StorySource } from "./types";

export const story243: StorySource = {
  id: "A243",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "AI revisions",
  headline: [
    "Give corrective feedback",
    "by voice"
  ],
  summary: "Quote the mistaken claim, dictate a case that disproves it and specify what the replacement must say. Name one detail to keep. Check the revised answer against both the failing case and a case that already worked.",
  cover: {
    type: "anatomy",
    title: "Give the assistant a test",
    labels: [
      "Mistake",
      "Counterexample",
      "Correction"
    ],
    examples: [
      {
        label: "Library",
        parts: [
          "“All returns go in the slot.”",
          "Board games are too wide.",
          "Send games to the desk. Keep books at the slot."
        ]
      },
      {
        label: "Hours",
        parts: [
          "“Return games to the desk any time.”",
          "The desk is open daily from 10 a.m. to 6 p.m.",
          "Give the desk hours and keep the book slot available overnight."
        ]
      }
    ]
  },
  lead: "Suppose your library accepts books through a slot at any hour. Games must go to the desk, which opens daily from ten to six. An assistant has written a cheerful little sign that would jam the slot on the first evening.",
  chapters: [
    {
      label: "One sentence",
      title: "Show the exception",
      body: [
        "Copy “All returns go in the slot” from the answer into a draft. With the cursor below it, start dictation and say “A board game won’t fit. Revise this line so games go to the desk and books can still use the slot.” Stop. Check that the two destinations are attached to the right objects.",
        "If you only say “This is wrong,” the assistant has to guess whether the problem is the tone, the opening hours or the size of the box."
      ]
    },
    {
      label: "A second pass",
      title: "Catch a new promise",
      body: [
        "Imagine the revision says “Return games to the desk any time.” The location is right. Now quote that line and dictate “The desk is open daily from 10 a.m. to 6 p.m. Give those hours for games and leave book returns open overnight.” Check the times by hand.",
        "Read the revised sign as someone arriving at seven in the evening with a game. Then try the same hour with a book. One visitor needs to return tomorrow. The other can finish now."
      ]
    }
  ],
  cta: [
    "Keep the",
    "slot open.",
    "A revision that sends everyone home at seven has fixed the game rule by breaking the book rule. Ask for that exception explicitly."
  ],
  related: [
    "A254",
    "A239"
  ]
};
