import type { StorySource } from "./types";

export const story389: StorySource = {
  id: "A389",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Spanish questions",
  headline: [
    "Dictate Spanish questions",
    "and check both marks"
  ],
  summary: "Choose Spanish recognition and dictate each question separately. Check for ¿ where the question begins and ? where it ends. Compare names and accents with the original, then repair any missing marks in the editor.",
  cover: {
    type: "before-after",
    title: "The addressee’s name is José",
    before: {
      label: "Synthetic Spanish reading, Whisper Tiny",
      text: "puedes venir mañana, José?",
      highlight: "puedes"
    },
    after: {
      label: "Edited by hand from the question",
      text: "¿Puedes venir mañana, José?",
      highlight: "¿Puedes"
    }
  },
  lead: "A question can end with the right mark and begin with a lowercase letter. It can also have both marks and ask something unintelligible. We got one of each from two short recordings.",
  chapters: [
    {
      label: "Two recordings",
      title: "Check the words inside the marks",
      body: [
        {
          intro: "In an editable Google document, choose",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: " and Spanish (Spain). Click the microphone, allow access if needed and ask “¿A qué hora abre la tienda?” Stop recording. Start a new line and repeat the process with “¿Puedes venir mañana, José?”"
        },
        {
          intro: "In a separate file test we used the Spanish synthetic voice Mónica and",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2, multilingual Tiny, language es. The first result was “¿A qué hora abrilate anda?” Both marks survived. Replace the damaged words after hora with “abre la tienda” to restore the question about opening time."
        },
        "The second recording gave “puedes venir mañana, José?” The name kept its accent. Select the first word and replace it with “¿Puedes” including the opening mark. Leave the closing mark and the comma before José in place. Your live results may differ."
      ]
    },
    {
      label: "The editor",
      title: "Move the name to the front",
      body: [
        "Edited by hand, the pair reads “¿A qué hora abre la tienda?” and “¿Puedes venir mañana, José?” Check qué, the ñ in mañana and the é in José against the intended text.",
        {
          intro: "If you put the name first, follow the",
          link: "https://www.fundeu.es/noticia/la-esquina-del-idioma-usted-no-ignore-la-coma-vocativa/",
          label: "Spanish punctuation rule",
          outro: " for direct address. Write “José, ¿puedes venir mañana?” The name now sits outside the question. The opening mark moves with the words being asked."
        }
      ]
    }
  ],
  cta: [
    "Count four",
    "question marks.",
    "Check both original lines for a pair of marks each. Then read the first question aloud to make sure it still asks when the store opens."
  ],
  related: [
    "A380",
    "A388"
  ]
};
