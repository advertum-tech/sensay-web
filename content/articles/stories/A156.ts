import type { StorySource } from "./types";

export const story156: StorySource = {
  id: "A156",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Microsoft Word",
  headline: [
    "When Word Dictate is missing",
    "or gives you no text"
  ],
  summary: "In Word for the web, open a blank editable document with your Microsoft 365 account. Check Home for Dictate. If it’s there, separate a microphone that never starts from words that fail to appear at the cursor.",
  cover: {
    type: "decision-tree",
    title: "Does the control exist?",
    question: "Can you see Dictate on Home in the blank document?",
    yes: {
      label: "Start it",
      detail: "No listening indicator? Check permissions. If it listens, test insertion in the body."
    },
    no: {
      label: "Check access",
      detail: "Expand the ribbon and confirm your account, subscription and editing mode."
    }
  },
  lead: "Two people open the same report. One sees a microphone. The other sees a neat row of tools for reading. A new file can tell you more than a new microphone.",
  chapters: [
    {
      label: "Missing",
      title: "Compare two documents in one browser",
      body: [
        "Use a current desktop version of Edge or Chrome with an internet connection. Note the profile in Word, create a blank document and type “Sample”. Undo it. Check Home with the ribbon expanded and inspect the overflow menu.",
        {
          intro: "If Dictate is missing in both files, check",
          link: "https://support.microsoft.com/en-us/office/if-dictation-in-office-isn-t-working",
          label: "Microsoft’s subscription and sign-in requirements",
          outro: " and whether your organization permits connected features. If the blank file works, check whether you can edit the report. Ask for editing access if it’s view-only."
        }
      ]
    },
    {
      label: "Silent",
      title: "Check where access stops",
      body: [
        "Click inside the test document and choose Dictate. If the browser asks for the microphone, check the site before allowing it. For a blocked request, inspect the site’s microphone permission and the operating system’s permission for the browser. Confirm that the selected input meter moves when you speak."
      ]
    },
    {
      label: "Listening",
      title: "Prove the words are editable",
      body: [
        {
          intro: "Start",
          link: "https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web",
          label: "Word Dictate",
          outro: " in the blank body. Wait for listening, say “The copper roof is finished” and stop. Try changing “copper” to “slate” by hand. If the meter moved but the line is blank, check the Dictate language and click back in the body before trying once more."
        },
        "For a support request, give the browser version, Word web or desktop edition, subscription type, edit mode, microphone status and which of the two files failed. Include the exact error text after removing private details."
      ]
    }
  ],
  cta: [
    "Compare the",
    "two roofs.",
    "Try the line in a disposable copy of the report. Record whether the word you can edit is in the document body or somewhere else."
  ],
  related: [
    "A186",
    "A400"
  ]
};
