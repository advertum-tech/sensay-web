import type { StorySource } from "./types";

export const story395: StorySource = {
  id: "A395",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Multilingual proofreading",
  headline: [
    "Proofread a dictated message",
    "across a language switch"
  ],
  summary: "Read across each change of language, checking the term and the short words beside it. Then restate the intended action in one language and compare it with the original request. A missing negative can reverse a perfectly spelled instruction.",
  cover: {
    type: "flowchart",
    title: "The request was to leave the button alone",
    steps: [
      {
        label: "Mark the switch",
        detail: "The draft reads “Pulsa Send ahora.” The English label sits between Spanish words."
      },
      {
        label: "Check the edges",
        detail: "The button says Send. The original says “No pulses Send ahora.” Restore No and the verb form pulses."
      },
      {
        label: "Read for meaning",
        detail: "“No pulses Send ahora” asks you to leave Send alone for now."
      }
    ]
  },
  lead: "An editor sees “Send” in a Spanish message and checks the button on the screen. The label matches exactly. It’s still possible to follow the instruction and do the opposite of what the sender intended.",
  chapters: [
    {
      label: "Two readings",
      title: "Look outward from the English word",
      body: [
        "Imagine a practice draft for a colleague using an English interface. Your approved Spanish instruction is “No pulses Send ahora.” The dictated version says “Pulsa Send ahora.” Keep the practice document separate from the actual message composer.",
        "Underline the English label. Read to the right for the timing, ahora. Read to the left for the action, pulsa. Compare that whole phrase with the original. Adding No by itself leaves you with the wrong verb form for this instruction.",
        "Edited by hand, the line reads “No pulses Send ahora.” Copy the complete corrected phrase from the reference if you’re unsure how the verb changes."
      ]
    },
    {
      label: "One decision",
      title: "Say what your colleague should do",
      body: [
        "Translate the effect into your own words. “Leave Send alone for now.” The original draft told your colleague to press it immediately. Both versions use the right English button name.",
        "If the request came only from memory, check with the sender before passing it on. And if the destination app has Spanish labels, confirm what the button actually says there before quoting an English label."
      ]
    }
  ],
  cta: [
    "Move the",
    "language boundary.",
    "Try “No pulses Send Test ahora.” Check the entire two-word label, then decide whether your colleague should touch it."
  ],
  related: [
    "A380",
    "A388"
  ]
};
