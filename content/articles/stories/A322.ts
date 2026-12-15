import type { StorySource } from "./types";

export const story322: StorySource = {
  id: "A322",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Screen readers",
  headline: [
    "Use dictation with Narrator",
    "on Windows 11"
  ],
  summary: "Have Narrator identify the focused item before you dictate. Stop voice typing, return to the editing area and ask Narrator to read the paragraph. Hearing a control name or a listening alert alone doesn’t confirm that your words reached the document.",
  cover: {
    type: "flowchart",
    title: "An audio check in a practice document",
    steps: [
      {
        label: "Focus",
        detail: "Use Narrator + Tab to hear the current item. Find the paragraph starting with “Route.”"
      },
      {
        label: "Dictate",
        detail: "Online with US English input, press Win + H and say “Take the ferry.” Say “Stop listening” and verify the stop."
      },
      {
        label: "Read back",
        detail: "In that paragraph, press Narrator + Ctrl + K. Listen for both “Route” and “Take the ferry.”"
      }
    ]
  },
  lead: "You hear “Take the ferry” while speaking. Did that come from feedback as you dictated, or is it part of the itinerary? Ask for the paragraph again with the microphone off.",
  chapters: [
    {
      label: "Before speaking",
      title: "Give the paragraph a name",
      body: [
        "With Narrator running, open a disposable Notepad document. Type “Route” followed by a space. Press Narrator + Tab for the current item, then Narrator + Ctrl + K for the current paragraph. Confirm that you hear “Route.” Use your configured Narrator key, usually Caps Lock or Insert.",
        {
          intro: "If the current item is a toolbar or a search box, navigate back into the document before continuing. These are",
          link: "https://support.microsoft.com/en-us/accessibility/windows/narrator/chapter-4-reading-text",
          label: "Narrator reading commands",
          outro: ". Ctrl interrupts reading if you need a quiet moment."
        }
      ]
    },
    {
      label: "After speaking",
      title: "Listen for the two parts together",
      body: [
        {
          intro: "With internet access, a working mic and English (US) input, start",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "voice typing",
          outro: " with Win + H. Wait for the listening cue. Say “Take the ferry,” pause and say “Stop listening.” If uncertain, use Win + Alt + H to reach the microphone control, inspect its state with Narrator and stop if active."
        },
        "Return to the document and read the paragraph again. Expect “Route” followed by “Take the ferry.” If you hear only “Route,” check nearby paragraphs and the focused item before repeating anything. If you hear interface words in the text, try headphones and wait for announcements to finish before speaking."
      ]
    }
  ],
  cta: [
    "Check a",
    "second route.",
    "Start another paragraph with “Return” and dictate “Walk home.” Read each paragraph separately. The ferry belongs on the outward trip."
  ],
  related: [
    "A329",
    "A323"
  ]
};
