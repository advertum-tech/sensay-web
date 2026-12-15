import type { StorySource } from "./types";

export const story327: StorySource = {
  id: "A327",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Keyboard reach",
  headline: [
    "Choose a dictation shortcut",
    "you can reach in both apps"
  ],
  summary: "Start with shortcuts your tool supports. Rule out conflicting commands, then try a full recording in each app from your usual hand position. Reject a key that requires an awkward reach, even if it works every time.",
  cover: {
    type: "decision-tree",
    title: "A key for notes and messages",
    question: "Can you reach, use and release the key comfortably in both apps without triggering another command?",
    yes: {
      label: "Keep it",
      detail: "Confirm the next ordinary keystroke still works in each draft."
    },
    no: {
      label: "Try another control",
      detail: "Reject a stretch or conflict. Compare another supported key or a different recording gesture."
    }
  },
  lead: "The easiest key to reach in a writing app might open a sticker panel in chat. You can spend the whole morning happily dictating notes before you ever find out.",
  chapters: [
    {
      label: "The shortlist",
      title: "Check what the key already does",
      body: [
        "Write down the current shortcut so you can restore it. Look at the alternatives in the dictation app and compare them with commands in both work apps and the operating system. Skip any key that could send a message or change live data.",
        {
          intro: "On a Mac using built-in Dictation, look under",
          link: "https://support.apple.com/guide/mac-help/mh40584/mac",
          label: "System Settings → Keyboard → Dictation → Shortcut",
          outro: ". Other tools may offer a fixed list or a single binding. If nothing fits, consider a different activation method."
        }
      ]
    },
    {
      label: "The reach",
      title: "Begin where your hand normally rests",
      body: [
        "Use a scratch document and a private practice chat with no recipients. With each safe candidate, enter “Put the sketch here.” Stop recording with the tool’s usual control. Try adding a period if one is missing or placing the caret before it if it’s already there.",
        {
          intro: "Imagine the first candidate works in the editor but opens the sticker panel in chat. Cross it out. A second works in both but requires shifting your whole hand twice. Record that cost too. If the problem is holding two keys together, test how your",
          storyId: "A328",
          label: "keyboard accessibility settings",
          outro: " affect the gesture."
        }
      ]
    }
  ],
  cta: [
    "Start in",
    "the other app.",
    "Repeat the test beginning in chat. Look for an extra panel or a missing first keystroke when you return to your notes."
  ],
  related: [
    "A329",
    "A091"
  ]
};
