import type { StorySource } from "./types";

export const story022: StorySource = {
  id: "A022",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Word documents",
  headline: [
    "Dictate a paragraph",
    "in Microsoft Word"
  ],
  summary: "Click in an editable Word document and choose Home → Dictate when available. Wait for the microphone to listen, speak and stop it. If you use an external dictation app, leave Word’s microphone off and start the app with its own shortcut.",
  cover: {
    type: "comparison",
    title: "Two ways to fill the paragraph",
    criterion: "Check",
    options: [
      {
        label: "Word Dictate"
      },
      {
        label: "Sensay desktop"
      }
    ],
    rows: [
      {
        label: "Start",
        values: [
          "Sign in with a supported account. Click in the paragraph, choose Home → Dictate and wait for the mic.",
          "Focus the paragraph. Hold the configured recording shortcut and wait for recording."
        ]
      },
      {
        label: "Finish",
        values: [
          "Stop with the active microphone control.",
          "Release and keep the paragraph focused."
        ]
      },
      {
        label: "Check",
        values: [
          "Review the words and paragraph style.",
          "Verify the inserted words and style. Insertion depends on permissions and focus."
        ]
      }
    ]
  },
  lead: "The annual report already has a heading called “Visitors.” You’re adding two sentences beneath it. If the first one turns up in the table of contents, it may have inherited the heading style.",
  chapters: [
    {
      label: "The insertion point",
      title: "Make room for body text",
      body: [
        "Open a practice copy you can edit. Find the heading and place the cursor in an empty paragraph directly below it. On Home, check Styles. Choose the document’s body style, often Normal. Leave the heading untouched."
      ]
    },
    {
      label: "The recording",
      title: "Choose one microphone",
      body: [
        {
          intro: "For",
          link: "https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web",
          label: "Microsoft’s Dictate feature",
          outro: ", use a supported version of Word with a working mic and internet access. Check your Microsoft 365 sign-in and subscription if the button is missing. In Word for the web, check browser microphone permission too."
        },
        "Start Dictate on Home, wait for the listening indicator and say “The west gallery reopened in May. Weekend tours resumed in June.” Stop with the mic control. Fix punctuation by hand as needed.",
        {
          intro: "If you already use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " across several editors, try its hold shortcut in a second practice copy. With recording and insertion access and the speech service available, hold, say the same two lines and release. Keep focus in Word until the result appears."
        }
      ]
    },
    {
      label: "The outline",
      title: "Check where the paragraph belongs",
      body: [
        "Click in the new sentences and check the active style. If it’s a heading, apply the body style to that paragraph only. If the text joined the heading itself, separate it into a new paragraph before changing its style. Recheck that Visitors is still a heading."
      ]
    }
  ],
  cta: [
    "Keep the",
    "months straight.",
    "May belongs to reopening and June to tours. Confirm both dates in the body paragraph before saving your working copy."
  ],
  related: [
    "A002",
    "A160"
  ]
};
