import type { StorySource } from "./types";

export const story192: StorySource = {
  id: "A192",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Microsoft Word",
  headline: [
    "Which dictation tool",
    "works best in Word?"
  ],
  summary: "Start with Word Dictate if you have Microsoft 365 and edit mainly in Word. On Windows 11, try Win + H for occasional entries across programs or Sensay on x64 for a hold-to-speak shortcut. Choose on the strength of the saved document, including its comments.",
  cover: {
    type: "comparison",
    title: "One Word file, three checks",
    criterion: "Check",
    options: [
      {
        label: "Word Dictate"
      },
      {
        label: "Win + H or Sensay"
      }
    ],
    rows: [
      {
        label: "Paragraph",
        values: [
          "Start from Home in the body.",
          "Click the body before starting the shortcut."
        ]
      },
      {
        label: "Replacement",
        values: [
          "Select “east” and try “west”.",
          "Try the same selection in a fresh copy."
        ]
      },
      {
        label: "Comment",
        values: [
          "Try the comment editor. Check where the words land.",
          "Focus the comment box first. Verify the anchor after posting."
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
          link: "https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web",
          label: "Home → Dictate",
          outro: ". Word needs a working internet connection. If you have perpetual Word 2019, skip this candidate. A missing Dictate button needn’t end the exercise."
        },
        {
          intro: "Click the text and press",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows key + H",
          outro: " for online voice typing. Click the microphone to stop. "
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
