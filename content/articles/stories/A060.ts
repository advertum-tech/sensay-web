import type { StorySource } from "./types";

export const story060: StorySource = {
  id: "A060",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Mac keyboards",
  headline: [
    "Start Mac Dictation",
    "without a Globe key"
  ],
  summary: "On an external keyboard, use Edit → Start Dictation or change the shortcut under System Settings → Keyboard → Dictation. Pick a combination you can press on that keyboard and test it again after reconnecting.",
  cover: {
    type: "decision-tree",
    title: "A shortcut for your desk",
    question: "Can you use a free modifier combination on the external keyboard?",
    yes: {
      label: "Assign it",
      detail: "Choose Customize in the Dictation shortcut menu. Check the result in two editors."
    },
    no: {
      label: "Use the menu",
      detail: "Choose Edit → Start Dictation in a supported editor. Keep the existing bindings."
    }
  },
  lead: "The little globe went away with your laptop keyboard when you put the Mac on a stand. The new keyboard has a row of media controls and a key marked Alt. Pressing the key in the old position changes the volume.",
  chapters: [
    {
      label: "A working control",
      title: "Start from the menu",
      body: [
        {
          intro: "Open TextEdit, create an empty document and click in it. Turn on Dictation under System Settings → Keyboard if needed. Choose",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Edit → Start Dictation",
          outro: " in TextEdit. Say “Desk lamp” and stop. If the words appear, you have a working route while you sort out the keys."
        }
      ]
    },
    {
      label: "The binding",
      title: "Use the keys you have",
      body: [
        "Return to Keyboard. Under Dictation, open the Shortcut menu. Choose an available combination or select Customize and press the keys on the external board. Apple gives Option-Z as an example. Check what the Mac actually displays before accepting a combination.",
        "Try the shortcut in TextEdit and then in your usual editor. If a menu opens in just one app, check that app’s shortcuts. If both editors type a character, the combination may be getting through as ordinary input. Choose another or use the menu where available."
      ]
    },
    {
      label: "After reconnecting",
      title: "Check the same board",
      body: [
        "Save your work. Disconnect and reconnect the external keyboard. With the pointer in a new TextEdit document, type a letter to confirm the board is active. Delete it and use the new shortcut to dictate “Floor lamp”."
      ]
    }
  ],
  cta: [
    "Keep the key",
    "you tested.",
    "Check for “Floor lamp” with no stray letter in front of it. Write down the shortcut as the Mac displays it."
  ],
  related: [
    "A069",
    "A075"
  ]
};
