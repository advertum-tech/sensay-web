import type { StorySource } from "./types";

export const story397: StorySource = {
  id: "A397",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Regional numbers",
  headline: [
    "Move a dictated decimal",
    "between regional formats"
  ],
  summary: "Confirm the quantity and unit first. Check the destination’s decimal separator and enter the value without a thousands separator. Verify that the result is numeric and matches an independent calculation before transferring other entries.",
  cover: {
    type: "comparison",
    title: "One length with two display formats",
    criterion: "Check",
    options: [
      {
        label: "United States"
      },
      {
        label: "Germany"
      }
    ],
    rows: [
      {
        label: "Grouped example",
        values: [
          "1,234.50 meters",
          "1.234,50 meters"
        ]
      },
      {
        label: "Decimal separator",
        values: [
          "Period",
          "Comma"
        ]
      },
      {
        label: "Thousands separator",
        values: [
          "Comma",
          "Period"
        ]
      },
      {
        label: "Enter in a numeric cell",
        values: [
          "1234.50",
          "1234,50"
        ]
      },
      {
        label: "Multiply meters by 100",
        values: [
          "123450 centimeters",
          "123450 centimeters"
        ]
      }
    ]
  },
  lead: "A note says “1,234.” A colleague expects a length of more than a kilometer. You expect just over a meter. Until someone checks the source, moving the comma is a guess.",
  chapters: [
    {
      label: "The quantity",
      title: "Say the unit twice",
      body: [
        "Suppose the original survey gives 123450 centimeters. Dictate “One thousand two hundred thirty-four meters and fifty centimeters” into a note. The intended length is 1234 whole meters plus half a meter. Keep the original centimeter reading beside it.",
        {
          intro: "In Google Sheets on a computer, open File → Settings and check the",
          link: "https://support.google.com/docs/answer/58515?hl=en",
          label: "spreadsheet locale",
          outro: ". Changing it affects the whole file. For a rehearsal use separate disposable sheets with US and German locales. Put the unit in a heading and use an ordinary numeric cell for the value."
        }
      ]
    },
    {
      label: "The transfer",
      title: "Use the original centimeters as a check",
      body: [
        {
          intro: "Check the",
          link: "https://support.google.com/docs/answer/56470?hl=en",
          label: "number format",
          outro: ". In US cell A2 enter 1234.50. In German cell A2 enter 1234,50. Use the plain digits from the note, omitting grouping marks. The display may drop the final zero."
        },
        {
          intro: "With English function names enabled, enter",
          link: "https://support.google.com/docs/answer/3093296?hl=en",
          label: "=ISNUMBER(A2)",
          outro: " in B2 and =A2*100 in C2. You want a true result and 123450 centimeters in both files. A text value can look perfect. A numeric value can still be off by a factor of a thousand."
        },
        "If either check fails, verify the unit, locale and cell format, then reenter just that value. If the source itself says only “1,234” without a known convention, ask before converting."
      ]
    }
  ],
  cta: [
    "Remove the",
    "half meter.",
    "Try 1234 meters in both practice sheets. The centimeter result should fall by 50 to 123400."
  ],
  related: [
    "A160",
    "A384"
  ]
};
