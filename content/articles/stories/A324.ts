import type { StorySource } from "./types";

export const story324: StorySource = {
  id: "A324",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Low vision",
  headline: [
    "Choose a dictation setup",
    "at your everyday zoom"
  ],
  summary: "Keep your usual text size, contrast and magnification during the trial. Choose a setup where you can tell when recording starts and stops, find the inserted words and check an edit. Test any sound cues with your regular audio equipment.",
  cover: {
    type: "mind-map",
    title: "What can you follow at your normal zoom?",
    topic: "A draft and its controls",
    branches: [
      {
        label: "Text size",
        detail: "Can you read the last word where it lands?"
      },
      {
        label: "Contrast",
        detail: "Can you distinguish the caret from the selection?"
      },
      {
        label: "Recording state",
        detail: "Can you tell listening from stopped while the draft is in view?"
      },
      {
        label: "Sound",
        detail: "If you rely on a cue, can you tell which change it signals?"
      }
    ]
  },
  lead: "A large line of type fills the screen. The recording indicator sits somewhere above the visible area. You can read every word of the draft and still have no idea whether it’s safe to speak to a colleague.",
  chapters: [
    {
      label: "The visible area",
      title: "Use a real line length",
      body: [
        {
          intro: "Keep your familiar display settings. In Windows 11,",
          link: "https://support.microsoft.com/en-us/windows/experience/change-the-size-of-text-in-windows",
          label: "Text size, Scale and Magnifier",
          outro: " affect different parts of what you see. Note which ones you use so you can repeat the trial at a second desk."
        },
        "Open a practice note. Dictate a sentence long enough to wrap, ending with “silver ribbon.” After stopping, find the last word and select it. Can you see both ends of the selection against the background? Try changing “ribbon” to “thread.” Check that “silver” remains."
      ]
    },
    {
      label: "The cue",
      title: "Find out what the sound means",
      body: [
        "Before trusting a tone, match it to the tool’s stated recording status. Use an accessible status announcement or ask someone to confirm the visible change during setup if necessary. A completion sound might mean the text is ready, several moments after recording ended.",
        "Repeat with your everyday headphones or speakers. If you have to pan away from the draft to check every stop, try repositioning the window or a tool with a nearby indicator. If you can’t confirm the stopped state independently, keep an accessible alternative available."
      ]
    }
  ],
  cta: [
    "Start at",
    "the right edge.",
    "Put the caret near the end of a long line. Dictate one more word and check whether you can still follow the recording state as the line wraps."
  ],
  related: [
    "A329",
    "A335"
  ]
};
