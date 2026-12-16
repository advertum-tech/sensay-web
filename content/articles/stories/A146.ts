import type { StorySource } from "./types";

export const story146: StorySource = {
  id: "A146",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Dictation history",
  headline: [
    "Find and copy",
    "an earlier dictation"
  ],
  summary: "Open History from Sensay’s menu bar icon on Mac 0.3.1 or its tray menu on Linux 0.2.1. Find the entry by its wording and time, choose “Copy the text” and check the version in a blank note.",
  cover: {
    type: "flowchart",
    title: "From an older row to a new draft",
    steps: [
      {
        label: "Recall",
        detail: "Pick a distinctive word and an approximate time."
      },
      {
        label: "History",
        detail: "Compare the wording of nearby entries on the original computer."
      },
      {
        label: "Copy",
        detail: "Use Copy the text on the matching row. Check it in a blank note."
      },
      {
        label: "Reuse",
        detail: "Transfer the checked passage to its new destination once."
      }
    ]
  },
  lead: "Three takes begin with “Welcome to the gallery.” The middle take mentions a blue door. The third is shorter and much easier to find because you dictated it last. You need the blue door.",
  chapters: [
    {
      label: "On the original computer",
      title: "Open the list",
      body: [
        "On macOS with Sensay 0.3.1, click the Sensay icon in the menu bar and choose History. On Linux 0.2.1, choose History from the tray menu. If there’s no tray, use the same installed application you normally run.",
        "For a running DEB or RPM installation with the sensay command available, enter sensay history in a terminal. For an AppImage, open a terminal in its folder and use the exact executable filename with the history argument. For a file named Sensay.AppImage the command is ./Sensay.AppImage history."
      ]
    },
    {
      label: "Similar entries",
      title: "Look past the opening words",
      body: [
        "Scroll to the approximate time of the takes. Compare the rows around that time. If the door is too far into a long sentence to see, inspect each likely entry in a private scratch note. Keep the candidates on separate lines.",
        "Save anything important already on the clipboard. Hover over the row and choose “Copy the text.” Paste in the empty note. Read through the direction after “blue door” as well. If a later revision says the door is closed, you may need to update the old passage before using it."
      ]
    },
    {
      label: "A gap in the list",
      title: "What can you recover?",
      body: [
        "A row with an error and no transcript gives you no words to copy yet. Check its status. For a missing row, check that you’re on the original computer and user account. Look in saved drafts or backups you control. Don’t assume a second device has the same history.",
        {
          intro: "Found the blue door in the text but can’t play it back? On Mac,",
          storyId: "A340",
          label: "the transcript can outlast the recording",
          outro: ". Save the wording you need while it’s available.",
        }
      ]
    }
  ],
  cta: [
    "Keep the",
    "right take.",
    "Copy the checked passage from your note to the new draft. Confirm the door and the direction after it, then clear any unneeded practice copies."
  ],
  related: [
    "A139",
    "A144"
  ]
};
