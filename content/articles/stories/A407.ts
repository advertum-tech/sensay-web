import type { StorySource } from "./types";

export const story407: StorySource = {
  id: "A407",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-20T17:25:00Z",
  topic: "Google Docs commands",
  headline: [
    "Edit a paragraph by voice",
    "in Google Docs"
  ],
  summary: "Open Voice typing with Tools → Voice typing, or in Chrome press Ctrl + Shift + S on Windows or ⌘ + Shift + S on Mac. Editing commands work only in English, with English as both the account and the document language. Say “Select wool”, check the highlight and dictate the replacement. For German or French, Google lists no spoken punctuation, so test one comma and one period and type any mark that comes out as a word.",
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
        "Three settings decide what happens to your words, and they are easy to mix up. The voice typing language is the language you speak. Google lists dozens, including German and French. Editing commands such as “Select wool” work only in English, and only when the account language and the document language are both English. Punctuation commands such as “Period” and “Comma” are listed in English, and Google warns that punctuation might not be available in every language.",
        {
          intro: "Type “Pack the wool scarf.” once in a practice document. Set File → Language to English.",
          link: "https://support.google.com/accounts/answer/32047?hl=en",
          label: "Check your Google account language",
          outro: " at myaccount.google.com/language: choose Language → Edit, select English and click Select. Then position the cursor after the sentence."
        },
        {
          intro: "Start Voice typing in one of three ways. In Chrome on Windows, press Ctrl + Shift + S. In Chrome on Mac, press ⌘ + Shift + S. In a supported browser, choose Tools → Voice typing. Google lists the",
          link: "https://support.google.com/docs/answer/179738?hl=en",
          label: "shortcut for both systems",
          outro: " as available in Chrome. For voice typing, Google lists the latest Chrome, Edge and Safari. Firefox isn’t on that list."
        },
        "A microphone box appears. If it shows a language, set it to English (US) for this test. Click the microphone if it isn’t listening yet. If the browser asks for the microphone, allow it for this site.",
        {
          intro: "If Voice typing is missing on a work or school account, your administrator may have turned it off. If the microphone doesn’t respond at all, fix",
          storyId: "A043",
          label: "microphone access",
          outro: " before testing commands."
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
      label: "German and French",
      title: "Test one comma and one period",
      body: [
        "Google’s voice typing guide, checked on December 20, 2026, lists punctuation words only in English. It doesn’t say which words, if any, insert a comma or a period in German or French. So treat your first sentence as a test, not as a command you can rely on.",
        "Open a new practice document and set File → Language to the language you will speak. Choose the same language in the microphone box if it shows one. Suppose you write to a colleague about a train. Say the sentence with the punctuation word you would normally use, then stop the mic.",
        "German: “Hallo Jana Komma der Zug kommt um acht Punkt”. The goal is “Hallo Jana, der Zug kommt um acht.”",
        "French: “Bonjour Léa virgule le train arrive à huit heures point”. The goal is “Bonjour Léa, le train arrive à huit heures.”",
        "Compare what you said with what Docs inserted. If the comma and the period appear, keep using those words in that language. If “Komma”, “Punkt”, “virgule” or “point” appears as text, use the fallback. Double-click that word, delete it and type the mark in its place. Google says you can move the cursor and fix a mistake without turning off the microphone. In the next sentences, skip the punctuation words and type each comma and period yourself.",
        "In a German or French document, select and move with the mouse or keyboard. Editing commands such as “Select” are English only, so they won’t change the selection there.",
        {
          label: "Record your test",
          template: "Voice typing language: \nDocument language (File → Language): \nComputer and browser:\nI said: \nDocs inserted: \nComma: worked / typed as a word\nPeriod: worked / typed as a word\nNext time I will: "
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
