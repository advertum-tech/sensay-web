import type { StorySource } from "./types";

export const story312: StorySource = {
  id: "A312",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Google Docs",
  headline: [
    "Voice typing not working",
    "in Google Docs?"
  ],
  summary: "Open an editable Google document in a current desktop version of Chrome, Edge or Safari. If Voice typing is missing, check the browser and editing mode. If the mic stays silent, check access. If words vanish, check focus and saving.",
  cover: {
    type: "decision-tree",
    title: "Find the first missing step",
    question: "Can you open Tools → Voice typing in an editable document?",
    yes: {
      label: "Check what happens next",
      detail: "No sound? Check microphone access. Words vanish? Check focus and saving."
    },
    no: {
      label: "Check the document",
      detail: "Try Editing mode in a new Google document in a supported browser."
    }
  },
  lead: "Start with a blank practice document. Use one short line for the test. “The desk faces west.” You’ll be looking for it in three places, first at the cursor, then in the document and finally in the saved copy.",
  chapters: [
    {
      label: "No menu",
      title: "Start in a document you own",
      body: [
        "Open a new Google document in a current desktop browser. Make sure you can type a letter and undo it. In the original file, check the mode and request edit access if necessary.",
        {
          intro: "Look under",
          link: "https://support.google.com/accessibility/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: ". If the command is still missing, try another supported browser and check whether your organization disables voice typing. When available, select the language, click the microphone, say “The desk faces west” and click again to stop."
        }
      ]
    },
    {
      label: "No sound",
      title: "Check the site and the computer",
      body: [
        {
          intro: "If the microphone never starts, inspect the site’s permission. In Chrome use the controls beside the address and check",
          link: "https://support.google.com/chrome/answer/2693767?hl=en-2",
          label: "microphone access",
          outro: ". Then check whether your operating system allows the browser to use the intended input. Speak while watching the input meter."
        },
        "After changing a permission, protect unsaved work before reloading the document. A moving meter alone doesn’t establish that the browser received the words."
      ]
    },
    {
      label: "Missing words",
      title: "Look before you dictate twice",
      body: [
        "Before dictating again, search the document for “faces west”. If you find it in another paragraph, close search and move the line. If you find it where you wanted it, skip the retry and check saving.",
        "Only if the words are absent, close search and click an empty line in the document body, away from comments. Start Voice typing, say “The desk faces west” once and stop. Check that line and search again. If it’s still missing, confirm the document is editable and review its save status.",
        {
          intro: "While online,",
          link: "https://support.google.com/docs/answer/49114/?co=GENIE.Platform%3DDesktop",
          label: "Docs saves changes as you type",
          outro: ". If the sync status shows a problem, keep an approved copy of the line and restore the connection before closing. Reopen the same document after it reports that it’s saved. Check version history if the sentence was there and someone later removed it."
        }
      ]
    }
  ],
  cta: [
    "Find the",
    "compass point.",
    "The reopened document should have exactly one copy of the line, in the intended paragraph. Remove any extra test copies."
  ],
  related: [
    "A019",
    "A333"
  ]
};
