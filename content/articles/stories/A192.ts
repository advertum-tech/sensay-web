import type { StorySource } from "./types";

export const story192: StorySource = {
  id: "A192",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Microsoft Word",
  headline: [
    "Which dictation tool",
    "works best in Word?"
  ],
  summary: "For Word with an eligible Microsoft 365 account, start with Home → Dictate. On Windows 11, try Win + H without installing software or Sensay on x64 for hold-to-talk input across apps.",
  cover: {
    type: "comparison",
    title: "Dictating in Word on Windows 11",
    criterion: "Tool",
    options: [
      {
        label: "Requirements"
      },
      {
        label: "Start and stop"
      }
    ],
    rows: [
      {
        label: "Word Dictate",
        values: [
          "Eligible Microsoft 365 plan and internet.",
          "Home → Dictate. Click the mic to stop."
        ]
      },
      {
        label: "Win + H",
        values: [
          "Online speech enabled. No Dictate subscription.",
          "Press Win + H. Click the mic to stop."
        ]
      },
      {
        label: "Sensay",
        values: [
          "x64 install. Internet for hosted mode.",
          "Hold the shortcut to speak. Release to insert."
        ]
      }
    ]
  },
  lead: "“The west gate opens at six.” If the words “Please confirm with security” end up in the same paragraph, you’ve just put an internal question into a public notice.",
  chapters: [
    {
      label: "The choices",
      title: "What your Word license changes",
      body: [
        {
          intro: "Use an editable DOCX on Windows 11. In the subscription edition of Word, sign in and look under",
          link: "https://support.microsoft.com/en-gb/word/dictate-your-documents-in-word",
          label: "Home → Dictate",
          outro: ". Word needs a working internet connection. If you have perpetual Word 2019, skip this candidate. A missing Dictate button needn’t end the exercise."
        },
        {
          intro: "Click the text and press",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows key + H",
          outro: ". Click the microphone to stop."
        },
        {
          intro: "If you want one held key across apps, try",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " on Windows x64. With hosted recognition, your audio goes to a service over the network. Hold your configured shortcut to speak and release it to insert."
        }
      ]
    },
    {
      label: "Three copies",
      title: "Change one direction in each file",
      body: [
        "These are acceptance checks for your Word build. Paragraph insertion, selection replacement and comment placement are untested here for all three tools. Write down your Word version and mark each check separately. A working paragraph tells you very little about a comment box.",
        "Make a private test document for each available tool. Dictate “The east gate opens at six.” Stop, select just “east” and say “west” in a new take. A clean replacement leaves one gate and one direction. If both directions survive, undo and type the replacement. Count that as a manual edit.",
        "Select “west gate”, choose Review → New Comment and click inside the comment box. Try “Please confirm with security.” Stop recording before you post the test comment. If dictation is unavailable there, type it manually or paste from a note. Record the extra step."
      ]
    },
    {
      label: "The verdict",
      title: "Reopen the DOCX",
      body: [
        "Save each copy, close it and reopen it. The notice should say “west” once. Open Comments and inspect the highlighted words. If a method works for body text but moves the question into the notice, rule it out for review work.",
        "Keep Word’s own tool if it completes the round trip in your usual view. Prefer Win + H if you can repeat it in email without installing anything. A held key earns its place if you can end a comment reliably before speaking to someone beside you."
      ]
    }
  ],
  cta: [
    "Check the",
    "printed notice.",
    "Open Print Preview with markup hidden and look for the internal question. If it’s visible, check the body text before sharing."
  ],
  related: [
    "A022",
    "A400"
  ]
};
