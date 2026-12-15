import type { StorySource } from "./types";

export const story068: StorySource = {
  id: "A068",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Mac accessibility",
  headline: [
    "Mac Dictation or Voice Control",
    "for commands and text?"
  ],
  summary: "Use Apple Dictation to speak into a field you can already select. Turn on Voice Control to navigate and enter text by voice. While Voice Control is on, it handles dictation and standard Mac Dictation is unavailable.",
  cover: {
    type: "comparison",
    title: "Apple’s built-in voice features",
    criterion: "Check",
    options: [
      {
        label: "Dictation"
      },
      {
        label: "Voice Control"
      }
    ],
    rows: [
      {
        label: "Task",
        values: [
          "Add words at the cursor",
          "Navigate controls and dictate text"
        ]
      },
      {
        label: "Enable",
        values: [
          "System Settings → Keyboard → Dictation",
          "System Settings → Accessibility → Voice Control"
        ]
      },
      {
        label: "Microphone",
        values: [
          "Choose the Dictation source",
          "Choose the mic for Voice Control"
        ]
      },
      {
        label: "While Voice Control is on",
        values: [
          "Standard Dictation unavailable",
          "Use Dictation mode for prose"
        ]
      }
    ]
  },
  lead: "You want to open a comments field and add a paragraph about a mural. The first sentence you plan to say is “Show numbers.” You’d rather keep those two words out of the art review.",
  chapters: [
    {
      label: "Access",
      title: "Choose the built-in feature",
      body: [
        {
          intro: "For ordinary voice typing, enable Dictation under System Settings → Keyboard. Confirm Enable if prompted, choose your microphone source and check the language. Click the field and choose Edit → Start Dictation where available. See",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple’s Dictation guide",
          outro: " for the keyboard alternative."
        },
        {
          intro: "For navigation, use System Settings → Accessibility → Voice Control. Turn it on and allow the initial download to finish while online. Check the language and microphone for this feature.",
          link: "https://support.apple.com/en-gb/guide/mac-help/mchl63d14732/27/mac/27",
          label: "Apple’s Voice Control setup",
          outro: " describes the first launch."
        },
        "Both features need a working microphone. Turning on Apple’s Voice Control under Accessibility is a different decision from granting an outside app control under Privacy & Security → Accessibility. Neither exercise requires adding a third-party app there."
      ]
    },
    {
      label: "The paragraph",
      title: "Speak the command before the description",
      body: [
        "Use English Voice Control for this rehearsal. With a disposable form open, say “Command mode,” then “Show numbers.” Find the number by the empty comment field. If it’s seven, say “Click seven.” Check the cursor. If the numbers are missing, review the supported commands in Voice Control settings.",
        {
          intro: "Say “Dictation mode,” then “The mural faces the courtyard. Its blue tiles catch the morning sun.” Look for those words in the field. Dictation mode still recognizes commands. In Command mode, ordinary prose is ignored.",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40719/27/mac/27",
          label: "Apple’s mode commands",
          outro: " describe the distinction."
        },
        "To return to standard Dictation, turn off Voice Control first and check Keyboard → Dictation again."
      ]
    }
  ],
  cta: [
    "Read the",
    "mural review.",
    "Check that the paragraph starts with “The mural” and contains neither the navigation command nor the number of the field."
  ],
  related: [
    "A072",
    "A083"
  ]
};
