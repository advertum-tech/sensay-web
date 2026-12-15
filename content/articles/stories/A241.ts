import type { StorySource } from "./types";

export const story241: StorySource = {
  id: "A241",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Spreadsheet prompts",
  headline: [
    "Dictate a spreadsheet formula prompt",
    "with a checkable total"
  ],
  summary: "Say what each row means and which calculation you need. Paste the actual headers and a small sample separately. Supply a result you worked out by hand so you can test the first formula and its copies.",
  cover: {
    type: "anatomy",
    title: "Two ways to calculate a sale",
    labels: [
      "Input columns",
      "Rule for row 2",
      "Expected result"
    ],
    examples: [
      {
        label: "Flat discount",
        parts: [
          "B2 holds 3 units. C2 holds 8 per unit. D2 holds 2 off the line.",
          "Multiply B2 by C2, then subtract D2 once.",
          "E2 should be 22."
        ]
      },
      {
        label: "Unit discount",
        parts: [
          "B2 holds 3 units. C2 holds 8 per unit. D2 holds 2 off each unit.",
          "Subtract D2 from C2, then multiply by B2.",
          "E2 should be 18."
        ]
      }
    ]
  },
  lead: "The phrase “two dollars off” is doing a lot of work on this receipt. With three cups at eight dollars each, the discount could be two dollars or six. The spreadsheet can give you a tidy answer either way.",
  chapters: [
    {
      label: "The rule",
      title: "Say how often the discount applies",
      body: [
        {
          intro: "Click in your assistant’s message box. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " on a desktop, hold your shortcut, describe the discount and release. Read the resulting text before you add the data. You still need to supply the cell references and sample yourself."
        },
        {
          label: "Formula request",
          template: "Write a formula for E2 that I can fill down one row. Each row is a sale. Multiply units by unit price and subtract one flat discount per sale. All amounts are in dollars. Show the two results and their sum.\n\nThe data below starts in A1.\nItem,Units,Unit price,Flat discount\nCup,3,8,2\nTray,2,10,1\n\nI expect E2 to be 22 and E3 to be 19, for a total of 41."
        }
      ]
    },
    {
      label: "The test",
      title: "Look for a result that is almost right",
      body: [
        "Try the proposed formula in a spare sheet with this sample. For the tray you start with 20 and take off one. If both rows return 22, inspect whether the copied formula still points to row 2. If the cup returns 18, check whether you took the discount off every cup and whether the references all point to row 2.",
        {
          intro: "If the assistant uses an unfamiliar function, ask for",
          storyId: "A248",
          label: "a worked explanation",
          outro: " using just the cup row. Check what happens to the two-dollar discount at each step."
        }
      ]
    }
  ],
  cta: [
    "Change the",
    "cup count.",
    "Set B2 to four. A flat discount should leave 30 on that line and 49 in total."
  ],
  related: [
    "A225",
    "A306"
  ]
};
