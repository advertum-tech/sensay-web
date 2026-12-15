import type { StorySource } from "./types";

export const story066: StorySource = {
  id: "A066",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Apple Pages",
  headline: [
    "Dictate an edit in Pages",
    "on a Mac"
  ],
  summary: "In Pages, click between the words you want to separate, start Mac Dictation with the shortcut in Keyboard settings and press Escape to stop. After switching windows or entering full screen, confirm the insertion point before the next phrase.",
  cover: {
    type: "flowchart",
    title: "Two edits in one paragraph",
    steps: [
      {
        label: "Place",
        detail: "Click just before “window” in the sentence below."
      },
      {
        label: "Speak",
        detail: "Start Mac Dictation and say “north”. Press Escape."
      },
      {
        label: "Return",
        detail: "Enter full screen. Click before “shelf” and check the caret."
      },
      {
        label: "Read",
        detail: "Dictate “upper”, stop and check both locations."
      }
    ]
  },
  lead: "“The window casts light on the shelf.” You want “The north window casts light on the upper shelf.” Each addition is only one word. Both can end up at the end of the paragraph.",
  chapters: [
    {
      label: "First edit",
      title: "Choose a position, not a whole object",
      body: [
        {
          intro: "Open a practice document in Pages and type the short original sentence. If you’re using a page layout template, double-click inside the text box. A border with handles means you’ve selected an object. Look for",
          link: "https://support.apple.com/guide/pages/select-text-and-place-the-insertion-point-tanf610b45cf/11.1/mac/1.0",
          label: "the blinking insertion point",
          outro: " before “window”."
        },
        {
          intro: "Open System Settings → Keyboard if you need to enable",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Dictation",
          outro: " or look up its shortcut. Return to Pages, click before “window” again and use the shortcut. Say “north”. Press Escape and check that the spaces on both sides are correct."
        }
      ]
    },
    {
      label: "Full screen",
      title: "Find the caret a second time",
      body: [
        "Use the green window control to enter full screen. Switch to a reference window and return. Click immediately before “shelf”. If the full word is highlighted, click once to collapse the selection or your new word could replace it.",
        "Dictate “upper”, stop with Escape and compare the sentence with the target. Fix extra spaces by hand. If the word appeared at the end, undo that insertion, click in the paragraph and type one letter. Undo the letter and verify the position before repeating the take."
      ]
    }
  ],
  cta: [
    "Read the",
    "two pairs.",
    "Find “north window” and “upper shelf” in the same paragraph. Both original nouns should still be there."
  ],
  related: [
    "A004",
    "A059"
  ]
};
