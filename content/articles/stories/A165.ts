import type { StorySource } from "./types";

export const story165: StorySource = {
  id: "A165",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Tables",
  headline: [
    "What to dictate",
    "inside a table"
  ],
  summary: "Set up the rows and columns manually. Dictate prose only after you see an insertion point inside the intended cell. Type or paste exact identifiers and numbers. Check the entire row when the text arrives.",
  cover: {
    type: "comparison",
    title: "One row in a repair log",
    criterion: "Check",
    options: [
      {
        label: "Use the keyboard"
      },
      {
        label: "Try dictation"
      }
    ],
    rows: [
      {
        label: "Asset",
        values: [
          "Enter the exact tag B-07.",
          "Leave the tag alone."
        ]
      },
      {
        label: "Condition",
        values: [
          "Place the cursor in the empty Condition cell.",
          "Say “The left hinge squeaks.”"
        ]
      },
      {
        label: "Quantity",
        values: [
          "Enter 2 in the Parts needed column.",
          "Keep numbers out of the condition sentence."
        ]
      }
    ]
  },
  lead: "The workshop has two blue folding chairs. One needs a hinge and the other needs paint. “The left hinge squeaks” can be a perfect transcription on the wrong chair.",
  chapters: [
    {
      label: "A test row",
      title: "Get inside the cell",
      body: [
        "Make a practice table with the three headings Asset, Condition and Parts needed. Enter B-07 and B-08 on separate rows. Check the zero in each tag. Put 2 under Parts needed for B-07.",
        "Enter editing mode in B-07’s empty Condition cell using the table editor’s normal controls. If all you see is a border around the cell, type a test letter and remove it to confirm where the cursor is. Stop if that changed another cell."
      ]
    },
    {
      label: "The first description",
      title: "Read across before moving down",
      body: [
        "Dictate the hinge sentence and finish the recording. Keep that cell active until the text arrives. Commit the edit using the editor’s controls. Check the row from left to right. B-07, hinge, 2. B-08’s condition should still be blank.",
        "If moving to another cell ends editing before the text lands, dictate into a separate note instead. Copy the sentence without a trailing line break. Paste inside the intended cell and inspect the row above and below."
      ]
    }
  ],
  cta: [
    "Sort the",
    "two chairs.",
    "In a copy, sort the entire table by tag in descending order. Confirm that the hinge and the 2 move together with B-07."
  ],
  related: [
    "A152",
    "A160"
  ]
};
