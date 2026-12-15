import type { StorySource } from "./types";

export const story308: StorySource = {
  id: "A308",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "PowerPoint",
  headline: [
    "Dictating slide titles",
    "and speaker notes"
  ],
  summary: "In PowerPoint for Microsoft 365, click inside a slide placeholder or its Notes pane before using Home → Dictate. Keep private cues in Notes and verify the audience’s actual display in Slide Show before sharing.",
  cover: {
    type: "comparison",
    title: "Two destinations in PowerPoint",
    criterion: "Check",
    options: [
      {
        label: "Title placeholder"
      },
      {
        label: "Notes pane"
      }
    ],
    rows: [
      {
        label: "Place the caret",
        values: [
          "Inside the title on the slide.",
          "Below the same slide in Normal view."
        ]
      },
      {
        label: "Dictate",
        values: [
          "“Quarterly repairs”",
          "“Ask Lee about the lift.”"
        ]
      },
      {
        label: "Check",
        values: [
          "The audience sees the title.",
          "Only the presenter should see the cue during the show."
        ]
      }
    ]
  },
  lead: "You want to discuss a broken lift with Lee before you show the costs. Putting “Ask Lee” under the title would make it the opening topic.",
  chapters: [
    {
      label: "Normal view",
      title: "Make the slide and its cue",
      body: [
        {
          intro: "Use PowerPoint for Microsoft 365 on Windows with a subscription, internet access and a working microphone. Pick a slide with a title placeholder. Click until the caret blinks inside it. Select",
          link: "https://support.microsoft.com/en-us/powerpoint/dictate-your-presentations-and-slide-notes-in-powerpoint",
          label: "Home → Dictate",
          outro: ", wait for listening and say “Quarterly repairs”. Stop with the mic button."
        },
        "Show Notes on the status bar if the pane is hidden. Click below the slide and start Dictate again. Say “Ask Lee about the lift.” Stop. If text went onto the slide, undo and type a test character in Notes before trying again. Undo the test character too."
      ]
    },
    {
      label: "If the ribbon is missing",
      title: "Use a different input path",
      body: [
        "On Windows 11 try Win + H while online after clicking in the target. Otherwise dictate in a note and paste just the cue. A selected placeholder border won’t tell you which part of the presentation is accepting words."
      ]
    },
    {
      label: "The other screen",
      title: "Look through the audience’s window",
      body: [
        {
          intro: "Run",
          link: "https://support.microsoft.com/en-us/powerpoint/present-your-slide-show",
          label: "the slide show",
          outro: " from this slide. With two displays, check that the audience gets the slide while Presenter View with notes stays on yours. When sharing remotely, choose the slide show window and inspect the sharing preview. If Lee’s name is visible to the audience, stop sharing and check both the slide content and the selected display."
        },
        "Notes can remain in the file you distribute. Keep sensitive details out of copies you give to others."
      ]
    }
  ],
  cta: [
    "Look for",
    "Lee.",
    "On the audience display you should see “Quarterly repairs” and no reminder to ask a question."
  ],
  related: [
    "A307",
    "A400"
  ]
};
