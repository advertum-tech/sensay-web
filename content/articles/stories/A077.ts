import type { StorySource } from "./types";

export const story077: StorySource = {
  id: "A077",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-21T15:13:11Z",
  topic: "Mac budget",
  headline: [
    "Free dictation for",
    "daily notes on a Mac"
  ],
  summary: "Start with Apple Dictation for short notes on a Mac. For local transcription with an included Whisper model, try Superwhisper Free on a supported Mac. If you like Wispr Flow, compare your full week of notes with the allowance shown after the trial.",
  cover: {
    type: "comparison",
    title: "A week of 42 notes on a Mac",
    criterion: "Option",
    options: [
      {
        label: "How to make a note"
      },
      {
        label: "Next week"
      }
    ],
    rows: [
      { label: "Apple Dictation", values: ["Use your Mac shortcut in Notes.", "Restart after 30 seconds of silence."] },
      {
        label: "Superwhisper Free",
        values: ["Select an included local Whisper model.", "Check which models remain after a trial."],
      },
      {
        label: "Wispr Flow Free",
        values: ["Hold the recording shortcut, speak and release.", "Check your allowance against 2,100 words plus retries."],
      },
      {
        label: "Sensay beta",
        values: [
          "Hold to record on macOS 13+.",
          "Free lists 7,000 words a week, so 2,100 leaves 4,900. Check how retries count. Needs internet. Free in beta.",
        ],
      },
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
          outro: " had a weekly allowance. After the trial, sign in on your Mac and look for your plan and weekly usage in Settings. Use the number your account shows. If it showed exactly 2,100 words, there would be no room for an extra 50-word note. Your own speaking sample gives a better estimate than a fixed conversion from minutes."
        },
        {
          intro: "Sensay Free has a fixed weekly figure. As of December 21, 2026,",
          link: "https://www.sensay.app/#start-for-free",
          label: "the Sensay plan list",
          outro: " shows 7,000 words a week on Free. Your 2,100 words fit, with 4,900 left for retries and extra notes. The same list says every plan is free during the private beta and prices will be announced at launch, so treat 7,000 as a beta figure. The page doesn’t say how retries are counted. Check the counter in the app after a week of notes."
        }
      ]
    },
    {
      label: "In Notes",
      title: "Try the same note in a second app",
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
        },
        {
          intro: "If you’d rather release a key to end each note, try",
          link: "https://www.sensay.app/facts",
          label: "Sensay on a compatible Mac",
          outro: ". Use macOS 13 or later on Intel or Apple silicon and stay online for hosted recognition. The private beta requires no card. Recheck access after the beta before relying on it for regular notes.",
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
