import type { StorySource } from "./types";

export const story159: StorySource = {
  id: "A159",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Paragraphs",
  headline: [
    "Give a dictated draft",
    "a paragraph break"
  ],
  summary: "Start a new paragraph when the reader’s question changes. Stop dictation, wait for the words and insert the break in the editor. In a plain text note, a blank line makes the change easy to see.",
  cover: {
    type: "before-after",
    title: "Where would you split this note?",
    before: {
      label: "One block",
      text: "The pool reopens Friday. The shallow end is ready. Refunds go through the front desk. Bring your receipt."
    },
    after: {
      label: "Start paragraph two here",
      text: "Refunds go through the front desk. Bring your receipt.",
      highlight: "Refunds"
    }
  },
  lead: "Imagine reading a swimming club notice on your phone. You already know when the pool opens. You just want your money back. How far into the block do you have to read to find the right counter?",
  chapters: [
    {
      label: "The hinge",
      title: "Give each part a question",
      body: [
        "The first two sentences answer “Can I swim?” The next two answer “How do I get a refund?” That puts the break before “Refunds.” Keep the receipt with the refund instructions.",
        "In a plain text note, stop the microphone and wait for the full block. Replace the space before “Refunds” with two line breaks. Compare the result with this version.",
        {
          label: "Two paragraphs",
          template: "The pool reopens Friday. The shallow end is ready.\n\nRefunds go through the front desk. Bring your receipt."
        }
      ]
    },
    {
      label: "The next take",
      title: "Put the cursor where the new thought begins",
      body: [
        "If you’re composing as you go, finish the pool update, stop and wait for insertion. Create the blank line yourself. Confirm the cursor is below it before starting the refund instructions. A notes app is a good place to do this if Return sends a message in your destination.",
        "Change “Bring your receipt” to “Weekend lessons resume in June.” That sentence belongs with a schedule or in a third paragraph. A fixed rule of two sentences per paragraph would miss the change."
      ]
    }
  ],
  cta: [
    "Scan for",
    "the receipt.",
    "Read only the first word of each paragraph. Can you find the refund instructions without rereading the pool update?"
  ],
  related: [
    "A168",
    "A174"
  ]
};
