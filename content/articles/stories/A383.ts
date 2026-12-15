import type { StorySource } from "./types";

export const story383: StorySource = {
  id: "A383",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Output language",
  headline: [
    "Speech recognition or translation?",
    "Choose what goes on the page"
  ],
  summary: "Choose transcription to keep the spoken language and translation to express the meaning in another language. Check the service’s task and target language with a short phrase. Keep the source transcript if anyone needs to verify the wording later.",
  cover: {
    type: "comparison",
    title: "One French sentence in two forms",
    criterion: "Check",
    options: [
      {
        label: "French transcription"
      },
      {
        label: "English translation"
      }
    ],
    rows: [
      {
        label: "Spoken input",
        values: [
          "Le musée ferme lundi.",
          "Le musée ferme lundi."
        ]
      },
      {
        label: "Desired output",
        values: [
          "Le musée ferme lundi.",
          "The museum closes on Monday."
        ]
      },
      {
        label: "What to check",
        values: [
          "French wording and day",
          "Meaning and day in English"
        ]
      }
    ]
  },
  lead: "“The museum closes on Monday” could be a useful result for an English visitor and an unusable answer for a French pronunciation class. The same five English words tell you very little about how they got there.",
  chapters: [
    {
      label: "The task",
      title: "Choose the language of the result",
      body: [
        "Suppose you say “Le musée ferme lundi.” For a record of the French wording, choose a tool that supports French speech and select transcription or the equivalent same-language option. Check for “ferme” and “lundi.” If you need both languages, save the French version before translating a copy.",
        "For an English notice, choose an English translation task and verify “closes” and “Monday.” “The museum opens on Monday” is in the right language and sends visitors there at exactly the wrong time."
      ]
    },
    {
      label: "The tool",
      title: "Look past the language menu",
      body: [
        {
          intro: "An input language setting can tell a service what you’re speaking. A translation target tells it what to produce. A service may support only certain directions. For example,",
          link: "https://github.com/openai/whisper/blob/main/README.md?plain=1",
          label: "OpenAI’s Whisper instructions",
          outro: " describe translation into English with multilingual models such as medium. The turbo model is intended for transcription and can return the source language even when asked to translate."
        },
        "If your dictation tool only enters text in the source language, use a separate approved translation step. A fluent English rendering belongs in a translation field. Keep it out of quotation marks attributed to a French speaker unless clearly labeled as a translation."
      ]
    }
  ],
  cta: [
    "Move the",
    "closing day.",
    "Replace “lundi” with “mardi.” Check that the French copy keeps “mardi” and the English notice now says Tuesday."
  ],
  related: [
    "A044",
    "A384"
  ]
};
