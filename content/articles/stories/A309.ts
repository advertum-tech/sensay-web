import type { StorySource } from "./types";

export const story309: StorySource = {
  id: "A309",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "PDF review",
  headline: [
    "Dictate a PDF comment",
    "another reader can open"
  ],
  summary: "Use a PDF reader’s comment tool, click the spot you mean and dictate inside the note. Post the comment to a local working copy, save the PDF and open that exact file in a second reader. Check the text as well as the marker.",
  cover: {
    type: "flowchart",
    title: "A comment that travels with the PDF",
    steps: [
      {
        label: "Locate",
        detail: "Find the caption on page 4 in a local copy."
      },
      {
        label: "Annotate",
        detail: "Place a comment beside the caption and dictate in the note."
      },
      {
        label: "Save",
        detail: "Post the note and save the annotated file."
      },
      {
        label: "Verify",
        detail: "Open the saved copy in a different reader and find the note."
      }
    ]
  },
  lead: "“The date is wrong” appears next to the correct date. The wrong one is in the photo caption below it. A yellow pin can hide the very number you want the editor to see.",
  chapters: [
    {
      label: "The location",
      title: "Leave the date visible",
      body: [
        {
          intro: "Work on a copy of a PDF that permits commenting. For this test use a local file, outside a shared review. In",
          link: "https://helpx.adobe.com/uk/acrobat/desktop/share-and-review-documents/review-documents/add-stickynotes-bubbles.html",
          label: "Adobe Acrobat",
          outro: ", select Add a comment from the quick actions, then click beside the caption. Click inside the note and dictate “Page four, market photo. Please check the year against the archive card.”"
        },
        "Stop dictation. Type the year as printed so there is no doubt which number you mean. Here the caption says 1938 and the heading says 1939. Read back the caption reference before selecting Post. Save the copy with a distinct filename."
      ]
    },
    {
      label: "The handoff",
      title: "Change readers",
      body: [
        {
          intro: "Close the file and open the saved copy in another viewer, for example",
          link: "https://help.foxit.com/manuals/pdf-reader/foxit-reader-for-mac/en-us/2023.2/Comment.html",
          label: "Foxit PDF Reader on Mac",
          outro: ". Check the Comments panel for the note on page 4. Select it and compare the text and location. A visible icon alone can hide a blank or truncated comment."
        },
        "If the note is missing, reopen the saved copy in Acrobat. Check the filename and comment filters in both readers. If only one viewer shows the note, agree on a viewer or send a separate page reference through an approved channel."
      ]
    }
  ],
  cta: [
    "Read back",
    "the year.",
    "In the second reader, check that the note points to the photo caption with 1938 and leaves the 1939 heading alone."
  ],
  related: [
    "A076",
    "A187"
  ]
};
