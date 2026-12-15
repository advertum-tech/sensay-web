import type { StorySource } from "./types";

export const story114: StorySource = {
  id: "A114",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Linux clipboard",
  headline: [
    "What happens to the clipboard",
    "when you dictate on Linux?"
  ],
  summary: "A clipboard-based tool can save some of your previous copy, offer the transcript for pasting and try to restore what it saved. Test the next paste separately. A correct sentence in the editor tells you little about the clipboard you have now.",
  cover: {
    type: "flowchart",
    title: "A successful clipboard paste in Sensay on X11",
    steps: [
      {
        label: "Save",
        detail: "The app reads an available format of your copied item, such as plain text."
      },
      {
        label: "Deliver",
        detail: "It offers the dictation and sends a paste shortcut to the editor."
      },
      {
        label: "Restore",
        detail: "If it still owns the clipboard and saved the old item, it can offer that item again."
      }
    ]
  },
  lead: "You copy a part number to use in three rows. Between the second and third you dictate a description. When you paste again, will you get the number or the description?",
  chapters: [
    {
      label: "Three rows",
      title: "Give each paste a place",
      body: [
        "Keep the original part number in its source file. In a disposable plain text document, type “AX-19” and copy it using the editor’s Copy command. Paste in the first two rows to confirm it works. Keep the source open.",
        "On a line of its own dictate “Brass hinge.” Stop, wait for the words and give the app a moment to finish. Without copying anything else, use the same Paste command on the third row. Avoid middle-click for this test so you’re using the same operation throughout."
      ]
    },
    {
      label: "The handoff",
      title: "Why the third row matters",
      body: [
        "Sensay for Linux 0.2.1 on X11 temporarily offers the dictation through the clipboard. The receiving editor must read it. Sensay then attempts to restore one saved format if it still owns the clipboard. Copying another item in the meantime changes that condition.",
        "If row three says “AX-19,” the number is available again. That result alone can’t distinguish restoration from a direct input method that never touched the clipboard, an option on some Wayland setups. It also says nothing about whether rich formatting would survive.",
        "If you see “Brass hinge” again or get a blank row, recopy the number from its source. If the editor never received the description, check for it in History before making another recording."
      ]
    }
  ],
  cta: [
    "Test a",
    "formatted copy.",
    "Repeat with a bold part number in a rich text editor. Compare both the letters and their weight on the last paste."
  ],
  related: [
    "A117",
    "A139"
  ]
};
