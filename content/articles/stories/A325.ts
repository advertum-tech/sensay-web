import type { StorySource } from "./types";

export const story325: StorySource = {
  id: "A325",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-20T17:14:00Z",
  topic: "Read-back test",
  headline: [
    "Choosing dictation software",
    "for dyslexia"
  ],
  summary: "If hearing a draft helps you check it, try Word Dictate with Read Aloud or Windows voice typing with Narrator. Pick the combination that makes it easiest to find a wrong word, change it and hear the corrected sentence again.",
  cover: {
    type: "comparison",
    title: "Hear a draft on Windows 11",
    criterion: "Check",
    options: [
      {
        label: "Word for Microsoft 365"
      },
      {
        label: "Notepad and Narrator"
      }
    ],
    rows: [
      {
        label: "Write",
        values: [
          "Home → Dictate, then stop.",
          "Win + H, then stop."
        ]
      },
      {
        label: "Listen",
        values: [
          "Review → Read Aloud.",
          "With Narrator on, use Narrator + Ctrl + K in the paragraph."
        ]
      },
      {
        label: "Repair",
        values: [
          "Pause, replace the word and replay.",
          "Stop speech, edit the word and reread the paragraph."
        ]
      }
    ]
  },
  lead: "Imagine writing directions to your flat. You know the door is beside a bakery. Your draft says “bank”. Both words are spelled correctly.",
  chapters: [
    {
      label: "Your paragraph",
      title: "Give both tools a fair chance",
      body: [
        "In a blank Word document, dictate “Meet me by the bakery. I’ll wait beside the red door.” Stop the microphone. If the words came out correctly, deliberately change “bakery” to “bank” so there’s something to find.",
        {
          intro: "Click before “Meet” and choose",
          link: "https://support.microsoft.com/en-us/word/listen-to-your-word-documents",
          label: "Review → Read Aloud",
          outro: ". Pause when you hear the error. Select “bank”, type “bakery”, then restart from the beginning of the sentence. Can you follow the spoken word back to its place?"
        }
      ]
    },
    {
      label: "Another route",
      title: "Try the same repair in Notepad",
      body: [
        {
          intro: "In Windows 11, click inside Notepad, start",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "voice typing with Win + H",
          outro: " and say the same directions. Stop the mic and set up the same error."
        },
        {
          intro: "Turn on Narrator in Settings → Accessibility → Narrator if you want to try a separate screen reader. Place the cursor inside the paragraph and use",
          link: "https://support.microsoft.com/en-us/accessibility/windows/narrator/chapter-4-reading-text",
          label: "Narrator + Ctrl + K",
          outro: ". The Narrator key is usually Caps Lock or Insert. Press Ctrl to quiet speech before editing. Replace the word, return to the paragraph and listen again. Turn Narrator off in Settings when you finish if it wasn’t on before."
        },
        {
          intro: "If spelling and handwriting are the harder part, and you want to fix a wrong word by voice instead of retyping it, see",
          storyId: "A426",
          label: "drafting and editing by voice with dysgraphia",
          outro: "."
        }
      ]
    },
    {
      label: "Your choice",
      title: "Count the actions you actually took",
      body: [
        "Count a shortcut, a click, a selection and typing a replacement as one action each. Start at the end of dictation and stop when you hear “bakery” in context. Exclude the deliberately planted error. Record one-time setup separately.",
        "Keep Word if its playback helps you locate the word. Keep the separate reader if you already know its keys and use them elsewhere. Two clicks you can find may be easier than one shortcut you can’t recall. Try the same replay with a paragraph of class notes before you use it to check an essay. For words that sound alike, check the spelling visually or by character."
      ]
    }
  ],
  cta: [
    "Play the",
    "directions again.",
    "Listen with the screen turned away. Which building would you walk to?"
  ],
  related: [
    "A192",
    "A207"
  ]
};
