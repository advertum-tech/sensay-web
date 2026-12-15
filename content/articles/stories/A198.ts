import type { StorySource } from "./types";

export const story198: StorySource = {
  id: "A198",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Reading notes",
  headline: [
    "Dictate a reading note",
    "you can trace to the page"
  ],
  summary: "Save the source, edition and page before dictating your interpretation. Stop recording and copy any exact quotation into a separate field. Reopen the page from your note and check the surrounding sentence before you cite it.",
  cover: {
    type: "anatomy",
    title: "A preflight note on Apollo 11",
    labels: [
      "My reading",
      "Exact fragment",
      "Source"
    ],
    examples: [
      {
        label: "Mission goal",
        parts: [
          "The release describes a plan for a lunar landing.",
          "“with the goal of landing”",
          "NASA, Apollo 11 Press Kit, July 6 release, PDF page 5, first paragraph"
        ]
      }
    ]
  },
  lead: "“NASA said the landing succeeded.” That sounds like a reasonable note to find in a folder called Apollo 11. Look at the date on this particular document and you have a reason to pause.",
  chapters: [
    {
      label: "The page",
      title: "Leave a trail to the first paragraph",
      body: [
        {
          intro: "Open the",
          link: "https://www.nasa.gov/wp-content/uploads/static/apollo50th/pdf/A11_PressKit.pdf#page=5",
          label: "Apollo 11 Press Kit",
          outro: ". Go to page 5 using the PDF viewer’s count if the link opens at the cover. Find the release dated July 6, 1969. Its opening paragraph places the intended landing after a planned July 16 launch."
        },
        "Copy the link and label which page count you used. Click under “My reading” in a note and dictate your interpretation. Stop. Copy the phrase “with the goal of landing” into its own field and compare it with the page image, especially if text selection in the scan produces odd characters.",
        {
          label: "Source note",
          template: "NASA, Apollo 11 Press Kit, release dated July 6, 1969\nhttps://www.nasa.gov/wp-content/uploads/static/apollo50th/pdf/A11_PressKit.pdf#page=5\nPDF page 5, opening paragraph of the release\nExact fragment — “with the goal of landing”\nMy reading — The release describes a plan for a lunar landing.\nStill needed — A later source for the outcome."
        }
      ]
    },
    {
      label: "The claim",
      title: "Decide what the page can support",
      body: [
        "Close the file and follow the saved link. Read the sentence containing your fragment. You can use this page to describe the mission’s stated goal. To say what happened, find a record made after the event.",
        "For a printed book, replace the link with enough information to find the same edition. Add the chapter and a few opening words if the page number changes in an ebook."
      ]
    }
  ],
  cta: [
    "Delete the",
    "interpretation.",
    "On a copy, hide “My reading.” Can you recover the reason for the word “plan” from the original paragraph?"
  ],
  related: [
    "A199",
    "A212"
  ]
};
