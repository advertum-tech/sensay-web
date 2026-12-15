import type { StorySource } from "./types";

export const story305: StorySource = {
  id: "A305",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Google Sheets",
  headline: [
    "Voice typing in Sheets",
    "without losing earlier rows"
  ],
  summary: "In Google Sheets, use desktop dictation inside an editable cell. On Windows 11, try Win + H online. Double-click an existing cell to extend it, then check the next address before you start another row. Google Docs’ Voice typing menu belongs to a different editor.",
  cover: {
    type: "flowchart",
    title: "Three rows in column B",
    steps: [
      {
        label: "B2",
        detail: "Dictate “Canvas”. Commit the cell and check its address."
      },
      {
        label: "B3",
        detail: "Append “recycled” after “Paper”. If Paper disappears, undo before moving on. Commit both words."
      },
      {
        label: "B4",
        detail: "Double-click. Check the caret. Dictate “Twelve sheets” and commit."
      },
      {
        label: "Recheck",
        detail: "Read B2, B3 and B4 separately. Verify the quantity."
      }
    ]
  },
  lead: "A volunteer has already filled in “Paper” halfway down your supplies list. You want to add the type of paper and fill the two gaps on either side.",
  chapters: [
    {
      label: "The empty cell",
      title: "Start above the existing entry",
      body: [
        {
          intro: "Use a practice sheet with “Paper” in B3 and empty B2 and B4. Double-click B2 to see an insertion point. Start",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: " with Win + H. Say “Canvas”, stop the mic and wait for the words. Press Enter. Reselect B2 and check its value."
        },
        "The microphone here belongs to Windows. Looking for the Google Docs voice command in the Sheets menu won’t help."
      ]
    },
    {
      label: "The occupied cell",
      title: "Place a space after Paper",
      body: [
        {
          intro: "Follow the",
          link: "https://support.google.com/docs/answer/46973?hl=en",
          label: "Sheets editing instructions",
          outro: ". Double-click B3, move to the end and type one space. Press Win + H, dictate “recycled” and stop. Wait for insertion. Check that both words are present before you press Enter. If all you see is “recycled”, press Escape while editing. If you already committed it, immediately undo with Ctrl + Z and check that Paper returned."
        }
      ]
    },
    {
      label: "The third row",
      title: "Verify what moved",
      body: [
        "Once B3 contains “Paper recycled”, double-click B4 and check for a blinking caret. A paste or an Enter key can change the active cell. Press Win + H, dictate “Twelve sheets”, stop, wait for the words and commit with Enter. Check the quantity and unit against the original. “12 sheets” also works for a note. Put 12 by itself in a separate numeric column if you need a total.",
        "If dictation won’t insert directly, use a plain note and copy one line at a time into cell edit mode. A clipboard containing tabs or line breaks can spread a paste beyond the intended cell."
      ]
    }
  ],
  cta: [
    "Follow",
    "column B.",
    "Click each of the three cells. You should find canvas, recycled paper and the number of sheets in that order."
  ],
  related: [
    "A306",
    "A165"
  ]
};
