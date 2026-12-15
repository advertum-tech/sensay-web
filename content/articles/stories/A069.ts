import type { StorySource } from "./types";

export const story069: StorySource = {
  id: "A069",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Mac Dictation",
  headline: [
    "What to say for punctuation",
    "and new lines on Mac"
  ],
  summary: "With English Mac Dictation, say “at sign” for @, “dot” for a period inside an address and “new line” to continue directly below it. Check the spaces around the symbols before using the address.",
  cover: {
    type: "before-after",
    title: "A two-line contact note",
    before: {
      label: "Spoken in English",
      text: "no space on hello at sign example dot com no space off new line Ask for Lee period"
    },
    after: {
      label: "Target in Notes",
      text: "hello@example.com\nAsk for Lee."
    }
  },
  lead: "You can read “hello at example dot com” back to someone and both understand the address. A mail client needs two symbols in exactly the right places.",
  chapters: [
    {
      label: "The keyboard setting",
      title: "Start with an English note",
      body: [
        {
          intro: "In System Settings → Keyboard, enable Dictation and choose English (US) for this exercise. Check its shortcut. Turn off Auto-punctuation for the first pass if that option is available. If Voice Control is running, its own dictation handles speech. Use",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Keyboard Dictation",
          outro: " on its own for this test."
        }
      ]
    },
    {
      label: "A small phrase book",
      title: "Keep the address together",
      body: [
        {
          intro: "Click in a blank note, start Dictation with the shortcut and speak the example above. Press Escape at the end. Use these",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40695/27/mac/27",
          label: "Apple dictation phrases",
          outro: " one at a time to isolate a mark that failed."
        },
        "“no space on” joins the next words. “no space off” restores normal spacing. End that instruction before the second line or the words in the request may run together.",
        "“at sign” inserts @. “dot” inserts a point. “comma” inserts a comma. “question mark” closes a question. “new line” continues one line down. “new paragraph” starts a separate paragraph."
      ]
    },
    {
      label: "The second pass",
      title: "Try the punctuation setting you prefer",
      body: [
        "Restore your usual Auto-punctuation setting. Repeat the request without saying “period” and inspect the ending. An automatic sentence ending does nothing to confirm the punctuation inside the address.",
        "If the address comes out as words, confirm the language shown for Dictation. For a real contact, compare against the original and type any ambiguous characters. The address above is only an example."
      ]
    }
  ],
  cta: [
    "Count the",
    "two symbols.",
    "Find exactly one @ and one dot on the first line. Make sure the request starts on the line beneath it."
  ],
  related: [
    "A060",
    "A085"
  ]
};
