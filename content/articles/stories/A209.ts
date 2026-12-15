import type { StorySource } from "./types";

export const story209: StorySource = {
  id: "A209",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Language lessons",
  headline: [
    "Dictate a note after",
    "a language lesson"
  ],
  summary: "Record one expression in a situation you remember, then add a question about a different situation for the next lesson. Verify the wording against your materials. A successful transcript doesn’t tell you how well you pronounced it.",
  cover: {
    type: "anatomy",
    title: "A pencil changes hands",
    labels: [
      "Expression",
      "My example",
      "Next question"
    ],
    examples: [
      {
        label: "The student asking",
        parts: [
          "Borrow something from someone",
          "Can I borrow a pencil from you?",
          "How would I ask more formally?"
        ]
      },
      {
        label: "The student offering",
        parts: [
          "Lend someone something",
          "I can lend you a pencil.",
          "Would I use the same verb for a library book?"
        ]
      }
    ]
  },
  lead: "At the end of class you remember a teacher handing you a pencil. On the way home, the two English verbs from that exchange seem to have traded places.",
  chapters: [
    {
      label: "The scene",
      title: "Keep the direction of the loan",
      body: [
        {
          intro: "Open a private note after class. Dictate “I had no pencil. I asked the teacher for one.” Stop. Check the expression in your lesson materials or compare",
          link: "https://downloads.bbc.co.uk/learningenglish/eiam/unit-1/191018_lend_vs_borrow.pdf",
          label: "lend and borrow",
          outro: " in a usage guide."
        },
        "Add the words you would use in that situation. “Can I borrow a pencil from you?” In this version the pencil comes to you. Now imagine another student has none. Say “I can lend you a pencil.” This time it leaves your hand."
      ]
    },
    {
      label: "The next lesson",
      title: "Bring a question with a context",
      body: [
        {
          label: "My lesson note",
          template: "Expression — borrow something from someone\nMy example — Can I borrow a pencil from you?\nSituation — I have nothing to write with and the teacher has a spare.\nNext class — How could I ask more formally if I were speaking to a visiting lecturer?"
        },
        "Mark a phrase as tentative if you can’t verify it. Ask your teacher to listen to you say the line if pronunciation is your concern. Even a perfectly spelled transcript leaves that question open.",
        "Once you have a reply, add the new wording below the question. Keep your original example so you can compare the two levels of formality."
      ]
    }
  ],
  cta: [
    "Switch",
    "roles.",
    "Write a second note as the teacher offering the spare pencil. Check that the verb changes from borrow to lend."
  ],
  related: [
    "A208",
    "A396"
  ]
};
