import type { StorySource } from "./types";

export const story211: StorySource = {
  id: "A211",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Kitchen notes",
  headline: [
    "Dictate recipe changes",
    "you can repeat next time"
  ],
  summary: "Name the batch size, original amount and measured change. Put a unit beside every number and calculate the final quantity by hand. If the extra splash went unmeasured, leave the total open.",
  cover: {
    type: "before-after",
    title: "One batch of dressing · 40 mL plus a measured 5 mL",
    before: {
      label: "Spoken reminder",
      text: "More lemon, another five, that was better."
    },
    after: {
      label: "Edited by hand",
      text: "Lemon juice for one batch · 40 mL in the recipe + 5 mL added = 45 mL total."
    }
  },
  lead: "“Add another five.” A week later you’ve got a lemon, a measuring spoon and a recipe card that already has a correction in the margin. Which version did you start from?",
  chapters: [
    {
      label: "At the desk",
      title: "Keep the starting recipe in view",
      body: [
        "Suppose you made one batch of dressing from the printed version. It calls for 40 mL of lemon juice. Your kitchen note says “extra 5 mL lemon.” Keep the margin correction on a separate line until you know which batch it belongs to.",
        "Dictate “For one batch I started with forty milliliters of lemon juice and added five milliliters. I liked the brighter taste.” Compare the text with the card, especially five versus fifty and milliliters versus teaspoons."
      ]
    },
    {
      label: "Next batch",
      title: "Choose the line you’ll cook from",
      body: [
        {
          label: "Dressing note · Edited by hand",
          template: "One batch, printed recipe\nLemon juice — 40 mL originally, 5 mL added, 45 mL total.\nNext time — Use 45 mL total for one batch. The extra 5 mL is already included.\nResult — Brighter taste."
        },
        "Keep the change in the notes and put only the final amount on your next ingredient list. Starting at 45 mL and adding another 5 mL would give you 50 mL.",
        "If all you remember is a splash, write “40 mL plus an unmeasured splash.” On the next run measure the extra juice separately before updating the recipe."
      ]
    }
  ],
  cta: [
    "Fold the",
    "card over.",
    "Hide the calculation. Does the remaining instruction still tell you the quantity, unit and batch size without adding the change twice?"
  ],
  related: [
    "A409",
    "A055"
  ]
};
