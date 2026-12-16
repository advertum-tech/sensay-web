import type { StorySource } from "./types";

export const story073: StorySource = {
  id: "A073",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Mac writing",
  headline: [
    "Mac dictation",
    "with long pauses"
  ],
  summary: "Use Apple Dictation for long stretches of uninterrupted speech on a Mac. It stops after 30 seconds of silence. If you pause often to consult sources, try separate takes with Sensay and check where the next paragraph lands.",
  cover: {
    type: "comparison",
    title: "Coming back to a report",
    criterion: "Check",
    options: [
      {
        label: "Apple Dictation"
      },
      {
        label: "Sensay on Mac"
      }
    ],
    rows: [
      {
        label: "Before writing",
        values: [
          "Enable Dictation for your language in Keyboard settings.",
          "macOS 13+, Intel or Apple silicon. Hosted mode needs internet.",
        ],
      },
      {
        label: "Pause",
        values: [
          "After 30 seconds of silence, restart.",
          "Release and wait for the text before switching."
        ]
      },
      {
        label: "Revision",
        values: [
          "Stop, select a paragraph and try replacing it.",
          "Select a paragraph and try one short take."
        ]
      },
      {
        label: "Return",
        values: [
          "Click back in the report and restart.",
          "Refocus before holding the key again."
        ]
      }
    ]
  },
  lead: "Page seventeen has the line “The ferry ran every day.” Your timetable is in a second window. It takes nearly a minute to find the small print about Sundays.",
  chapters: [
    {
      label: "Your Mac",
      title: "Choose what to put on the desk",
      body: [
        "Look in About This Mac for the chip and macOS version. In System Settings → Keyboard, turn on Dictation and check its shortcut and language. On Apple silicon, supported configurations let you mix typing and speaking. Stop before typing for a test you can also use on Intel. If you plan to work offline, check the information for the selected language in Dictation settings before leaving your connection.",
        {
          intro: "",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple’s guide",
          outro: " explains the difference between a long take and a silent pause. You can keep speaking, but after 30 silent seconds the next sentence needs a fresh start."
        },
        {
          intro: "",
          link: "https://www.sensay.app/facts",
          label: "Sensay for Mac",
          outro: " supports Intel and Apple silicon on macOS 13 or later. Try it if deliberate stops suit your reference breaks and you can hold a key comfortably. Hosted recognition needs internet access."
        }
      ]
    },
    {
      label: "Page seventeen",
      title: "Make two copies of a long document",
      body: [
        "In the first copy dictate a paragraph with Apple Dictation. Leave a gap of 40 seconds without speaking. Check the indicator and restart at the cursor. Finish your sentence, then press Escape. For the other copy, hold the Sensay key for each stretch of speech and release before the gap.",
        "Select the ferry paragraph alone, leaving its final paragraph break in place. In each copy dictate “The ferry ran Monday through Saturday.” Stop and check the heading below. If you see both accounts, undo. Replace the paragraph by hand and count the interruption."
      ]
    },
    {
      label: "The interruption",
      title: "Switch to the timetable",
      body: [
        "Stop first. With Sensay, release the key and wait until the last words appear in the report before switching windows. Read the source, click back after “Saturday” and add “There was no Sunday service.” Check the source window as well. Text in the wrong file outweighs a quick restart.",
        "Prefer the built-in option if pauses are rare and your hands need to stay free. If you regularly lose sentences after long pauses, a deliberate release and a fresh press may cost fewer rereads."
      ]
    }
  ],
  cta: [
    "Find the",
    "Sunday sentence.",
    "Search both copies for “every day”. Check whether the obsolete claim survived alongside its replacement."
  ],
  related: [
    "A039",
    "A202"
  ]
};
