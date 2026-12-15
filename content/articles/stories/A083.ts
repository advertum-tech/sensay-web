import type { StorySource } from "./types";

export const story083: StorySource = {
  id: "A083",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Windows 11",
  headline: [
    "Set up Voice Access",
    "for commands and text"
  ],
  summary: "On Windows 11 version 22H2 or later, turn on Voice Access under Settings → Accessibility → Speech. Download a supported language while online. Use Commands mode to control apps, Dictation mode for literal text and Default mode to mix the two.",
  cover: {
    type: "comparison",
    title: "Say “Open Notepad” with an editor focused",
    criterion: "Check",
    options: [
      {
        label: "Commands mode"
      },
      {
        label: "Dictation mode"
      }
    ],
    rows: [
      {
        label: "Expected action",
        values: [
          "Windows tries to open Notepad.",
          "The words go into the editable area."
        ]
      },
      {
        label: "What to check",
        values: [
          "Look for the active Notepad window.",
          "Look for the literal words in your draft."
        ]
      },
      {
        label: "Return",
        values: [
          "Say “Default mode”.",
          "Say “Default mode”."
        ]
      }
    ]
  },
  lead: "Imagine writing instructions for a colleague. You need the words “Open Notepad” on the page. Windows keeps opening another window.",
  chapters: [
    {
      label: "First start",
      title: "Give Voice Access a language and a mic",
      body: [
        {
          intro: "Follow",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/set-up-voice-access",
          label: "Microsoft’s Voice Access setup",
          outro: " on an updated Windows 11 PC. For these examples, choose English (United States), download the speech files and select the microphone you intend to use. After setup, recognition can run offline. Commands vary by language."
        },
        "Check the bar along the top of the screen. If the microphone is asleep, say “Voice access wake up” or use its microphone control. Make sure the bar shows it’s listening."
      ]
    },
    {
      label: "One phrase",
      title: "Put the same words in two places",
      body: [
        {
          intro: "Say “Commands mode”, then “Open Notepad”. Check the active window. In an empty note, say “Dictation mode”, then “Open Notepad”. Look for those words as text. Check the",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/voice-access-command-list",
          label: "mode commands",
          outro: " if your bar shows a different state."
        },
        "Say “Default mode”, then “Press Enter” to start a new line. With automatic punctuation off, say “Use the lower drawer period”. With it on, say “Use the lower drawer” and check for the final period. Pause, say “Select lower”, confirm that only that word is selected and dictate “upper”. You should have “Use the upper drawer.” If the selection is wrong, cancel it before replacing anything."
      ]
    },
    {
      label: "A smaller job",
      title: "When a shortcut is enough",
      body: [
        {
          intro: "If the words “Select lower” appeared in your document, check the mode and remove those words before retrying. If you only need to fill a text field and can use the keyboard, you can switch tools.",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/voice-access-frequently-asked-questions-faqs",
          label: "Exit Voice Access first",
          outro: ". Leaving it running can give you a reminder instead of the voice typing panel."
        },
        {
          intro: "While online, click the field and press",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Win + H",
          outro: " to start Windows voice typing."
        }
      ]
    }
  ],
  cta: [
    "Write a",
    "one-line instruction.",
    "If you tried Win + H, stop it and start Voice Access again. In an empty note, use Dictation mode to write “Open Notepad” once. Return to Default mode and check the bar."
  ],
  related: [
    "A054",
    "A006"
  ]
};
