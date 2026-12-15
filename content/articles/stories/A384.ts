import type { StorySource } from "./types";

export const story384: StorySource = {
  id: "A384",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Language settings",
  headline: [
    "Dictate in another language",
    "with English menus"
  ],
  summary: "Keep the display language you prefer. In desktop Google Docs, choose a speech language under Tools → Voice typing and check the keyboard separately for typed edits. Windows voice typing instead follows the selected Windows input language.",
  cover: {
    type: "anatomy",
    title: "Three settings on one computer",
    labels: [
      "Interface",
      "Typed keys",
      "Speech input"
    ],
    examples: [
      {
        label: "First draft",
        parts: [
          "English menus",
          "US keyboard layout",
          "French in Docs voice typing"
        ]
      },
      {
        label: "Correction",
        parts: [
          "English menus",
          "Use the current layout to type “mardi”",
          "Microphone off"
        ]
      },
      {
        label: "Next message",
        parts: [
          "English menus",
          "Same US keyboard layout",
          "English in Docs voice typing"
        ]
      }
    ]
  },
  lead: "Your instructions say “Choose Tools.” Your message starts with “Bonjour.” Keeping both on the same screen makes it easier to follow the instructions as you write.",
  chapters: [
    {
      label: "The speech language",
      title: "Change one setting in Docs",
      body: [
        {
          intro: "In a desktop browser that supports",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Docs voice typing",
          outro: ", open an editable document. Leave the interface in English and the computer’s keyboard layout as it is. This example starts with a US layout."
        },
        "Choose Tools → Voice typing and select French. Click the microphone, grant access if appropriate and say “Bonjour, on se voit lundi.” Click again to stop. Look for French words and the day lundi. The Tools menu should still read “Tools.”"
      ]
    },
    {
      label: "The keyboard",
      title: "Move the appointment",
      body: [
        "With the microphone off, select lundi and type mardi. If the keys produce unexpected letters, check your keyboard layout. If the spoken line came out in English, check which speech tool was active. A separate desktop app can use its own recognition model.",
        {
          intro: "To go back to English speech, choose English in the Docs panel and try a fresh line. If you used",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Win + H",
          outro: " on Windows 11 instead, select an installed input language with Win + Space before restarting voice typing. That switch can also affect typed keys."
        }
      ]
    }
  ],
  cta: [
    "Keep Tuesday",
    "in French.",
    "Read the first line after adding an English line. Check that “mardi” survived and that you can still find the Tools menu."
  ],
  related: [
    "A326",
    "A391"
  ]
};
