import type { StorySource } from "./types";

export const story405: StorySource = {
  id: "A405",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Shop listings",
  headline: [
    "Dictate a product description",
    "from facts you can verify"
  ],
  summary: "Pick a feature you can demonstrate with the item in front of you. Describe one use you tried, give the relevant limit and remove claims that would need a different test.",
  cover: {
    type: "anatomy",
    title: "A notebook sleeve on the bench",
    labels: [
      "Verified feature",
      "Tried use",
      "Limit"
    ],
    examples: [
      {
        label: "Sample fit",
        parts: [
          "An open fabric sleeve with one pocket",
          "Holds our 14 × 20 × 1 cm notebook",
          "The flap on our 14 × 20 × 3 cm binder catches at the opening."
        ]
      }
    ]
  },
  lead: "“Fits your favorite notebook” is a lovely line until somebody’s favorite notebook has a pen loop and a very thick cover.",
  chapters: [
    {
      label: "At the desk",
      title: "Try the awkward case",
      body: [
        "Suppose you make fabric sleeves. Count the pockets and examine the opening. Try a closed notebook measuring 14 × 20 × 1 cm. In this example it slides all the way in. A binder with the same width and height, 3 cm thick and fitted with a flap, catches at the opening.",
        "Dictate what happened. “One open pocket for my sketchbook. Easy to slip in a bag. Fits anything up to three centimeters thick.” Stop there. Did you actually test the bag? Did you find a maximum thickness?"
      ]
    },
    {
      label: "On the page",
      title: "Give buyers the sample dimensions",
      body: [
        "Keep the use you observed. Copy the notebook dimensions from your bench notes and make it clear which object you measured. Drop the claim about a bag until you’ve tried one.",
        {
          label: "Listing · Edited by hand",
          template: "Keep a slim notebook in one open fabric pocket. Our 14 × 20 × 1 cm sketchbook slid all the way in. The flap on our 14 × 20 × 3 cm binder caught at the opening."
        },
        "The binder differs in two ways. A smooth 3 cm book might fit, so leave the maximum thickness open. If buyers keep asking about a particular model, test it separately before adding an answer to your FAQ."
      ]
    }
  ],
  cta: [
    "Circle one",
    "promise.",
    "Find the widest claim in a listing and replace it with a sentence naming the item you actually tried."
  ],
  related: [
    "A406",
    "A410"
  ]
};
