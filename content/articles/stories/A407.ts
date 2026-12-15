import type { StorySource } from "./types";

export const story407: StorySource = {
  id: "A407",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Google Docs commands",
  headline: [
    "Edit a paragraph by voice",
    "in Google Docs"
  ],
  summary: "In desktop Chrome on Windows, press Ctrl + Shift + S in an editable Google document to open Voice typing. For editing commands, use English for your Google account, the document and speech. Say “Select wool”, check the highlight and dictate the replacement.",
  cover: {
    type: "before-after",
    title: "An edit and a new paragraph",
    before: {
      label: "First draft",
      text: "Pack the wool scarf.",
      highlight: "wool"
    },
    after: {
      label: "Say “Select wool”, “silk”, “Go to the end of the paragraph”, “New paragraph”, then “Keep it dry period”",
      text: "Pack the silk scarf.\nKeep it dry.",
      highlight: "silk"
    }
  },
  lead: "“Select wool” looks ridiculous in a packing list. It’s also a useful diagnostic. The microphone heard the words, but the editor treated them as part of your luggage.",
  chapters: [
    {
      label: "Before speaking",
      title: "Make selection unambiguous",
      body: [
        {
          intro: "Type “Pack the wool scarf.” once in a practice document. Set File → Language to English, confirm that your Google account language is English and position the cursor after the sentence. Use the",
          link: "https://support.google.com/docs/answer/179738?hl=en",
          label: "Windows keyboard shortcut",
          outro: " above or choose Tools → Voice typing. Select English (US). Start the microphone if it isn’t listening and grant the site access if appropriate."
        }
      ]
    },
    {
      label: "The edit",
      title: "Wait for the highlight",
      body: [
        "Say “Select wool” on its own. Look for the selection before saying “silk”. If you see the wrong range, stop the mic and click back in the sentence. Select the word manually if necessary. After replacement check the space on either side of silk.",
        {
          intro: "Pause. Say “Go to the end of the paragraph”. Check the caret after the period. Say “New paragraph”, then “Keep it dry period”. Stop with the mic.",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Google’s voice command guide",
          outro: " lists the selection, navigation and paragraph phrases."
        }
      ]
    },
    {
      label: "Literal commands",
      title: "Repair the draft first",
      body: [
        "If you see “select wool” as additional text, stop and undo just that insertion. Check the account and document languages again. Test one command at a time with a pause on each side. If the microphone doesn’t respond at all, troubleshoot access before testing commands.",
        {
          intro: "Choose",
          link: "https://support.google.com/docs/answer/6367684?co=GENIE.Platform%3DDesktop&hl=en",
          label: "View → Show non-printing characters",
          outro: ". Look for the paragraph mark after “scarf.” A wrapped line has no mark there. A manual line break has a different symbol."
        }
      ]
    }
  ],
  cta: [
    "Check the",
    "paragraph mark.",
    "Look for the paragraph boundary before “Keep it dry.” Remove any command words from the list before sharing."
  ],
  related: [
    "A085",
    "A312"
  ]
};
