import type { StorySource } from "./types";

export const story306: StorySource = {
  id: "A306",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Excel on Windows",
  headline: [
    "Dictating in Excel",
    "without replacing a cell"
  ],
  summary: "In Excel for Microsoft 365 on Windows 11, try Win + H in an editable cell. To extend existing text, place the caret after its last character in the formula bar before speaking. Check the full value before committing.",
  cover: {
    type: "flowchart",
    title: "Add a note to a workbook",
    steps: [
      {
        label: "Select",
        detail: "Use an empty practice cell. Check its address."
      },
      {
        label: "Edit",
        detail: "Click inside the formula bar. For an existing note, place the caret at the end."
      },
      {
        label: "Dictate",
        detail: "Start Win + H online. Stop before committing."
      },
      {
        label: "Verify",
        detail: "Inspect the full entry. Press Enter, reselect the cell and read the formula bar."
      }
    ]
  },
  lead: "A narrow column shows “Box sealed”. The formula bar says “Box sealed after inspection”. You need to add the courier’s name without losing the inspection record.",
  chapters: [
    {
      label: "Empty cell",
      title: "Try a plain text value",
      body: [
        {
          intro: "In a disposable worksheet, double-click an empty B3 so you can see an insertion point. Start",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: " with Win + H while connected. Say “Box sealed after inspection.” Click the mic to stop. If the words look right, press Enter. Reselect B3 and read its value above the grid."
        },
        "If the cell editor won’t take dictation, try the same phrase in Notepad. Copy the checked line and paste it into the formula bar with the caret ready. Keep the example to one line."
      ]
    },
    {
      label: "Existing note",
      title: "Extend it from above the grid",
      body: [
        "Select B3 and click after “inspection” in the formula bar. Type a period and a space if needed. Dictate “Collected by Rowan.” Stop. You should see both sentences before pressing Enter.",
        {
          intro: "If the first sentence has vanished, press Escape while still editing. If you already committed the replacement, undo immediately with Ctrl + Z and check B3 again. Microsoft describes both editing locations in",
          link: "https://support.microsoft.com/en-gb/excel/edit-cell-contents?nochrome=true",
          label: "Edit cell contents"
        }
      ]
    },
    {
      label: "Numbers",
      title: "Keep the calculation in another cell",
      body: [
        "Type a parcel count such as 12 into C3 by hand. Check the value and format separately. A sentence containing “twelve” doesn’t make B3 a numeric input. If you see a working formula beginning with an equals sign, leave that cell alone and put the explanation in a separate notes column."
      ]
    }
  ],
  cta: [
    "Narrow the",
    "column again.",
    "Reselect B3 and read the end of the formula bar. Check that both the inspection and Rowan survived."
  ],
  related: [
    "A305",
    "A165"
  ]
};
