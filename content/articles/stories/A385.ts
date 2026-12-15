import type { StorySource } from "./types";

export const story385: StorySource = {
  id: "A385",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Language detection",
  headline: [
    "Can automatic language detection",
    "handle a single word?"
  ],
  summary: "Test an isolated word and a sentence containing it in separate recordings with automatic detection enabled. Compare the language label if available and the actual text. A good result on a longer sentence gives you little assurance about one-word entries.",
  cover: {
    type: "comparison",
    title: "One synthetic Spanish voice in multilingual Whisper Tiny",
    criterion: "Check",
    options: [
      {
        label: "A single word"
      },
      {
        label: "A sentence"
      }
    ],
    rows: [
      {
        label: "Intended text",
        values: [
          "Pan.",
          "Voy a comprar pan."
        ]
      },
      {
        label: "Detected language",
        values: [
          "English",
          "Spanish"
        ]
      },
      {
        label: "Returned text",
        values: [
          "Ben.",
          "Voy a comprar pan."
        ]
      },
      {
        label: "Meaning",
        values: [
          "A name in place of bread",
          "The plan to buy bread survives"
        ]
      }
    ]
  },
  lead: "Ask someone to pick up “pan” from a Spanish shopping list and you’ll get bread. Give the same job to someone reading English and you might end up with new cookware. In one small speech test we got a third possibility, Ben.",
  chapters: [
    {
      label: "Two recordings",
      title: "What the detector actually chose",
      body: [
        {
          intro: "We generated two separate Spanish clips with the same synthetic voice, Paulina, and used",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2 with multilingual Tiny, language set to auto and translation off. We gave the program one file at a time."
        },
        "The log for “Pan” said English and the transcript read “Ben.” For “Voy a comprar pan” the log said Spanish and the text matched the sentence. We changed several things at once, including duration and the way the voice pronounced the word in context. Two clips can’t tell us which change mattered."
      ]
    },
    {
      label: "Your entries",
      title: "Try the list in both languages",
      body: [
        "Pick a word you actually use. Record it alone and in a sentence. Repeat in your other language with a fresh recording each time. If your app carries context between entries, start fresh sessions where possible. Write down any language label separately from any misspelling.",
        "Without a label you can still judge the resulting list. You can’t reliably tell which language the system chose. If only full sentences work, dictate a sentence and trim it, choose the language explicitly where possible or type the item."
      ]
    }
  ],
  cta: [
    "Make a",
    "shopping list.",
    "Try two isolated items in your usual setup. Ask whether the person shopping could buy the right things from those words alone."
  ],
  related: [
    "A382",
    "A384"
  ]
};
