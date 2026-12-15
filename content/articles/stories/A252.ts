import type { StorySource } from "./types";

export const story252: StorySource = {
  id: "A252",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Document formatting",
  headline: [
    "Dictate a formatting request",
    "that protects the wording"
  ],
  summary: "Supply the document separately from your spoken instructions. Quote the exact lines that should become headings, specify their levels and say what must stay untouched. Check the outline and the wording independently.",
  cover: {
    type: "comparison",
    title: "Formatting a weekly review",
    criterion: "Check",
    options: [
      {
        label: "Existing text"
      },
      {
        label: "Requested treatment"
      }
    ],
    rows: [
      {
        label: "Main heading",
        values: [
          "Weekly review",
          "Use the first heading level."
        ]
      },
      {
        label: "Subsection",
        values: [
          "Open items",
          "Use the second heading level under Weekly review."
        ]
      },
      {
        label: "Body",
        values: [
          "Open items stay on the board until Friday.",
          "Keep this entire sentence as body text."
        ]
      }
    ]
  },
  lead: "A colleague selects every line that starts with “Open items” and turns it into a heading. The document now has a sentence about Friday in its outline. All the words survived. The structure didn’t.",
  chapters: [
    {
      label: "The brief",
      title: "Describe the two levels without reading the whole file",
      body: [
        "Paste the original lines from the document after the instructions. Use exact line matches, including punctuation. Dictate the formatting around those quotations and replace any misheard headings from the original.",
        {
          label: "Formatting request with sample text",
          template: "Keep the following three lines in order and preserve every word and punctuation mark. Apply Heading 1 to the full line “Weekly review” and Heading 2 to the full line “Open items”. Leave the final sentence as body text. Add nothing. If you can only return text, give me a separate list of the styles to apply by hand.\n\nSource begins\nWeekly review\nOpen items\nOpen items stay on the board until Friday.\nSource ends"
        }
      ]
    },
    {
      label: "The check",
      title: "Read the outline with the body hidden",
      body: [
        "In your editor’s outline, look for one parent and one child. If you received only a list of styles, apply them in a copy of the document first. A text response by itself leaves the original file unchanged.",
        "Now compare the three lines with the source. “until Friday” and “by Friday” can look similar in a quick scan, but only one preserves the instruction."
      ]
    }
  ],
  cta: [
    "Change the",
    "last line.",
    "Add a second sentence starting with “Open items” to the body. The outline should still contain exactly two headings."
  ],
  related: [
    "A190",
    "A257"
  ]
};
