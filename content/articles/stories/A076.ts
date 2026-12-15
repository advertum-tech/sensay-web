import type { StorySource } from "./types";

export const story076: StorySource = {
  id: "A076",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Preview on Mac",
  headline: [
    "Dictate a text annotation",
    "in Preview on Mac"
  ],
  summary: "Duplicate the PDF, open the copy in Preview and add a Text box from the Markup toolbar. Put the insertion point inside the box before starting Dictation. Save and reopen the copy to verify the label.",
  cover: {
    type: "flowchart",
    title: "A label on the floor plan",
    steps: [
      {
        label: "Copy",
        detail: "Duplicate the PDF in Finder and rename the copy."
      },
      {
        label: "Place",
        detail: "Open the copy in Preview and add a Text box."
      },
      {
        label: "Speak",
        detail: "Edit the placeholder and dictate the label."
      },
      {
        label: "Save",
        detail: "Move the box into place and save the copy."
      },
      {
        label: "Reopen",
        detail: "Check the label and the original drawing."
      }
    ]
  },
  lead: "You want “Coat check” to stay visible beside the west door. A note that opens when someone clicks a tiny square won’t help a volunteer looking at a printout.",
  chapters: [
    {
      label: "The copy",
      title: "Start in Finder",
      body: [
        {
          intro: "Select the original PDF and use File → Duplicate. Rename the copy so you can identify it later. Open that copy in Preview. Go to the page with the west door and show the",
          link: "https://support.apple.com/en-gb/guide/preview/prvw11580/11.0/mac/26",
          label: "Markup toolbar",
          outro: ". Choose Text. You are adding an annotation over the page. The floor plan itself stays underneath."
        }
      ]
    },
    {
      label: "The box",
      title: "Replace the placeholder",
      body: [
        {
          intro: "Double-click inside the text box. Select the placeholder text within it. If you see only handles, click into the words again. With Mac Dictation enabled, choose",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Edit → Start Dictation",
          outro: " and say “Coat check”. Stop and inspect the box. Remove a final period if one appeared."
        },
        "If the command is unavailable there, dictate the words in TextEdit and paste them over the placeholder. Move the box beside the west door without covering its swing direction."
      ]
    },
    {
      label: "The saved copy",
      title: "Close the window",
      body: [
        "Use File → Save and close the copy. Reopen it from Finder. For a paper handout, check the print preview too. If the label is missing there, resolve that before making copies."
      ]
    }
  ],
  cta: [
    "Find the",
    "west door.",
    "Open the original and the copy side by side. Only the copy should have “Coat check”, and both should show the door clearly."
  ],
  related: [
    "A309",
    "A069"
  ]
};
