import type { StorySource } from "./types";

export const story304: StorySource = {
  id: "A304",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Airtable",
  headline: [
    "Dictate into an Airtable",
    "long text field"
  ],
  summary: "Check the record and field name, enter editing mode and put the caret where the new text belongs. For multiple paragraphs, expand the cell with Shift + Space while it’s selected. Reopen it afterward to verify the whole note.",
  cover: {
    type: "comparison",
    title: "Two views of one field",
    criterion: "Check",
    options: [
      {
        label: "Grid cell"
      },
      {
        label: "Expanded cell"
      }
    ],
    rows: [
      {
        label: "Best for",
        values: [
          "A short addition you can see in full.",
          "Several paragraphs or a note with existing text."
        ]
      },
      {
        label: "Focus",
        values: [
          "Enter edit mode and find the insertion point.",
          "Select the cell and press Shift + Space, then click in the text."
        ]
      },
      {
        label: "Review",
        values: [
          "Check the visible change in the correct row.",
          "Reopen and compare the first and last lines."
        ]
      }
    ]
  },
  lead: "In the grid, both “Window seat” and “Window shade” start with the same inspection note. The important sentence in one record is five lines below the fold. A blue outline around the cell gives you little reassurance about where the next words will land.",
  chapters: [
    {
      label: "The record",
      title: "Keep the old opening",
      body: [
        {
          intro: "Use a test row where you can edit an",
          link: "https://support.airtable.com/articles/6193043870-long-text-fields-in-airtable",
          label: "Airtable long text field",
          outro: ". For this example choose Window seat, record WS-12, and the field “Inspection notes”. Preserve its opening line, “Frame checked Monday.” Save a permitted copy of existing text first."
        },
        "For a short edit, double-click in the text and check for a blinking caret. Avoid starting dictation with the whole cell selected. If you can’t see the end, exit the edit without changing it and select the cell."
      ]
    },
    {
      label: "The longer entry",
      title: "Open the text itself",
      body: [
        {
          intro: "Use",
          link: "https://support.airtable.com/articles/7905594155-airtable-grid-view",
          label: "Shift + Space",
          outro: " to expand that cell. Space alone on a selected cell opens the record. Click after the existing text, insert a paragraph break and dictate “The left hinge still squeaks.” Stop and read the last word. Leave the field using the normal close control and let changes save."
        }
      ]
    }
  ],
  cta: [
    "Open WS-12",
    "a second time.",
    "Expand Inspection notes again. You should find both Monday’s frame check and the squeaky hinge. Verify the shade row is unchanged."
  ],
  related: [
    "A303",
    "A306"
  ]
};
