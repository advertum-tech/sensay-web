import type { StorySource } from "./types";

export const story334: StorySource = {
  id: "A334",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Display scaling",
  headline: [
    "Make dictation easier to see",
    "with larger text"
  ],
  summary: "Compare two usable display scales on the same screen. At each one, check the recording indicator, the end of a recent transcript and the control you use to recover text. Enlarging the document alone can leave those controls just as hard to see.",
  cover: {
    type: "comparison",
    title: "Two settings on one high-resolution screen",
    criterion: "Check",
    options: [
      {
        label: "Current scale"
      },
      {
        label: "Larger interface"
      }
    ],
    rows: [
      {
        label: "Indicator",
        values: [
          "Locate the recording state and watch it change on release",
          "Check that both states stay visible above the screen edge"
        ]
      },
      {
        label: "History",
        values: [
          "Read the end of the latest entry",
          "Check wrapping and reach the copy action"
        ]
      },
      {
        label: "Draft",
        values: [
          "Find the insertion point",
          "Check that the indicator leaves the current line readable"
        ]
      }
    ]
  },
  lead: "“The return entrance is on the north side.” The words you most need to check in History are the last two. They are also the first to disappear when a window runs out of room.",
  chapters: [
    {
      label: "A starting point",
      title: "Check three places from your chair",
      body: [
        "Use an empty document at your normal reading size. Record the entrance sentence. Note where the indicator appears while you speak and how you tell recording has ended. Check that the current line stays visible.",
        "Open the app’s history if available. In Sensay for Mac 0.3.1, choose History from the menu bar and hover over the matching entry to find “Copy the text.” Look for “north side.” If the row cuts off, copy into an enlarged document to confirm the ending. Save anything important on your clipboard first."
      ]
    },
    {
      label: "A second scale",
      title: "Make the controls larger too",
      body: [
        {
          intro: "Note your current display setting so you can restore it. On a Mac, go to System Settings → Displays and choose an available resolution that makes objects larger.",
          link: "https://support.apple.com/en-gb/guide/mac-help/mchl86d72b76/27/mac/27",
          label: "Apple’s display instructions",
          outro: " explain the available views. Other desktops may offer a scale control instead."
        },
        "Repeat the sentence with “south side” so you can identify the new entry. Check the indicator at the screen edge and the latest History row in the same window position. If the copy control now falls outside the usable area, try moving the window inward or an intermediate scale.",
        "Keep the setting where you can tell when to stop speaking and reach the full sentence comfortably. A readable draft alone covers only one part of that job."
      ]
    }
  ],
  cta: [
    "Find the",
    "south entrance.",
    "Without changing screens, recover the second sentence and verify its last two words at your preferred reading size."
  ],
  related: [
    "A067",
    "A324"
  ]
};
