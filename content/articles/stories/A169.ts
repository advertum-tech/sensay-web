import type { StorySource } from "./types";

export const story169: StorySource = {
  id: "A169",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Quotations",
  headline: [
    "Dictate around a quote",
    "without changing its meaning"
  ],
  summary: "Keep the source open. Dictate your explanation separately, then copy or transcribe the exact passage and compare it with the original in context. If you have only a recollection, use a clearly attributed paraphrase when you can support it. Leave quotation marks out.",
  cover: {
    type: "flowchart",
    title: "Can the reader trust this quote?",
    steps: [
      {
        label: "Locate",
        detail: "Find the speaker, passage and surrounding sentences."
      },
      {
        label: "Separate",
        detail: "Write your summary outside the quotation marks."
      },
      {
        label: "Match",
        detail: "Compare every word and check what a short extract leaves out."
      },
      {
        label: "Decide",
        detail: "Restore any missing condition that changes the meaning or use a supported paraphrase."
      }
    ]
  },
  lead: "The curator wrote “We can lend the screen if the roof is fixed.” It would take only five of those words to put a very different promise in the exhibition newsletter.",
  chapters: [
    {
      label: "A paper letter",
      title: "Keep the condition with the offer",
      body: [
        "Imagine the letter is signed by curator Lina Park. In a new draft, dictate “The museum has offered a loan with one condition.” Stop and wait for the words. On a new line type the attribution and opening quotation mark.",
        "Read the full sentence from the letter into that spot, then stop. Compare every word, the final period and the closing quotation mark against your intended layout. Add or correct punctuation manually. “We can lend the screen” matches the first five words exactly. Cutting the rest still changes the offer."
      ]
    },
    {
      label: "A missing page",
      title: "Choose what you can support",
      body: [
        "If the letter is digital, copying the entire sentence can save a pass through recognition. Read the next line too. It might name a deadline for the repair.",
        "Suppose the letter is unavailable and your notes only say “loan possible after roof repair.” You can write that your notes describe a possible loan after repairs. Don’t supply a deadline, claim approval or present the notes as Park’s exact words. If the newsletter needs a direct quote, wait for the source."
      ]
    }
  ],
  cta: [
    "Read it as",
    "the borrower.",
    "Could a reader assume the screen is available today regardless of repairs? If so, restore the condition in the sentence they will see."
  ],
  related: [
    "A167",
    "A171"
  ]
};
