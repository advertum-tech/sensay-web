import type { StorySource } from "./types";

export const story250: StorySource = {
  id: "A250",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Translation prompts",
  headline: [
    "Dictate a translation request",
    "for a specific audience"
  ],
  summary: "Say which language and region you need, who will read the translation and how it should sound. Stop dictating and paste the original under a separate heading. Ask a fluent reader to check the tone and what the notice asks them to do.",
  cover: {
    type: "anatomy",
    title: "Two briefs for the same notice",
    labels: [
      "Target",
      "Reader",
      "Tone"
    ],
    examples: [
      {
        label: "Sign at the counter",
        parts: [
          "Spanish for Mexico",
          "A customer collecting a first order",
          "Friendly and direct, with one polite request"
        ]
      },
      {
        label: "Staff handbook",
        parts: [
          "Spanish for Mexico",
          "A new clerk explaining pickup",
          "Neutral and precise, with the customer named explicitly"
        ]
      }
    ]
  },
  lead: "“Make it sound friendly” could give you a lovely welcome to the store. Suppose the only thing a customer needs to know is which receipt to bring.",
  chapters: [
    {
      label: "The brief",
      title: "Picture the reader at the counter",
      body: [
        {
          intro: "Start an unsent prompt in a blank note. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, speak the instructions and release. You should see your instructions in the field. The translation itself is a separate job for a translator or an AI assistant."
        },
        "Give “friendly” a limit. For a small sign, one polite sentence leaves room for the name of the document. Stop the microphone before pasting the approved wording.",
        {
          label: "Translation request",
          template: "Translate only the source below into Spanish for Mexico. This is a sign for customers collecting their first order. Address the customer directly in one polite sentence. Keep the distinction between the two receipts. Return just the sign text.\n\nSource\nPlease bring your order receipt, not your delivery receipt."
        }
      ]
    },
    {
      label: "The proof",
      title: "Ask which receipt to bring",
      body: [
        "Give a fluent reviewer the translation without the brief. Ask them to choose between an order receipt and a delivery receipt and read the instruction as if speaking to a customer. If both slips sound acceptable, restore the distinction before discussing politeness.",
        "For a handbook, change the reader and ask for an instruction to the clerk. “Ask the customer to bring…” belongs there. A customer looking at the sign would wonder who else they need to ask."
      ]
    }
  ],
  cta: [
    "Cover up",
    "the instructions.",
    "Read only the source block. It should contain one request about receipts and no directions about tone."
  ],
  related: [
    "A257",
    "A396"
  ]
};
