import type { StorySource } from "./types";

export const story077: StorySource = {
  id: "A077",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Mac budget",
  headline: [
    "Free dictation for",
    "daily notes on a Mac"
  ],
  summary: "Start with Apple Dictation for short notes on a Mac. For local transcription with an included Whisper model, try Superwhisper Free on a supported Mac. If you like Wispr Flow, compare your full week of notes with the allowance shown after the trial.",
  cover: {
    type: "comparison",
    title: "What survives the trial?",
    criterion: "Check",
    options: [
      {
        label: "Apple Dictation"
      },
      {
        label: "Superwhisper Free"
      }
    ],
    rows: [
      {
        label: "Short note",
        values: [
          "Start in Notes with the Mac shortcut.",
          "Use an included local Whisper model in Notes."
        ]
      },
      {
        label: "Limit to check",
        values: [
          "Silence ends a take after 30 seconds.",
          "Check model access after any Pro trial."
        ]
      },
      {
        label: "Keep a copy",
        values: [
          "Copy from Notes to a text file.",
          "Check insertion in Notes, then copy from there."
        ]
      }
    ]
  },
  lead: "An idea occurs to you at the kitchen table, between two calls and on the way out of the office. By Friday you’ve made dozens of notes, each too short to feel like much.",
  chapters: [
    {
      label: "One week",
      title: "Count the whole routine",
      body: [
        "Imagine six half-minute notes a day for seven days. That’s 42 notes or 21 minutes of speech. At 50 words per note you’d produce roughly 2,100 words. Pauses and retries can make those two estimates diverge.",
        {
          intro: "On December 15, 2026,",
          link: "https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment",
          label: "Wispr Flow Free",
          outro: " applied an account-dependent weekly word limit. Check the meter after the trial ends. An allowance of exactly 2,100 would leave no room for an extra 50-word note. Don’t turn a word allowance into minutes without your own speaking sample."
        }
      ]
    },
    {
      label: "Two routes",
      title: "Keep the text in an app you control",
      body: [
        {
          intro: "In Notes, put the cursor on a blank line. Use the shortcut shown under System Settings → Keyboard → Dictation. Say “Ask about the upstairs rehearsal room.” Press Escape.",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple’s built-in option",
          outro: " needs no extra dictation subscription and stops after 30 seconds of silence."
        },
        {
          intro: "For another route, check",
          link: "https://superwhisper.com/download",
          label: "Superwhisper’s Mac requirements",
          outro: ". Choose an included local Whisper model, start its recording shortcut in a second note and stop as configured. Confirm you can still select that model after any trial."
        },
        {
          intro: "",
          link: "https://superwhisper.com/students",
          label: "The free plan",
          outro: " covers basic Whisper dictation. Don’t build your free routine around paid AI processing or importing recordings."
        }
      ]
    },
    {
      label: "An exit test",
      title: "Can you leave with your notes?",
      body: [
        "Copy each completed note into TextEdit, save it and reopen the file with the dictation app closed. This tests taking your writing with you. It says nothing about exporting audio or an app’s entire history.",
        "If the room request becomes a letter, open the saved copy in Pages and try adding “larger” before “upstairs”. Keep the Mac shortcut if those quick notes are already easy. Prefer a local model if you need that processing route and your Mac handles it comfortably."
      ]
    }
  ],
  cta: [
    "Save the",
    "room request.",
    "Open the TextEdit copy and confirm that it still says “upstairs”."
  ],
  related: [
    "A095",
    "A066"
  ]
};
