import type { StorySource } from "./types";

export const story249: StorySource = {
  id: "A249",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Workplace prompts",
  headline: [
    "Give context by voice",
    "without reading private data aloud"
  ],
  summary: "Decide what you can share before starting the microphone. Describe the decision with fictional labels and only the relationships that affect it. If the remaining details could identify someone or your rules prohibit the tool, leave the case out.",
  cover: {
    type: "before-after",
    title: "An invented customer example",
    before: {
      label: "Too specific to dictate",
      text: "Write to Ada Finch at Pine Yard about order PY-427. One of three cups broke. She wants a replacement."
    },
    after: {
      label: "A reusable question",
      text: "Draft a reply to a buyer who wants a replacement for one broken cup in a set of three. Make no delivery promises.",
      highlight: "one broken cup"
    }
  },
  lead: "Suppose you’re looking at a return request. The order number is in a large font at the top. The only words that change your answer are buried in the final sentence. The buyer wants the broken piece replaced.",
  chapters: [
    {
      label: "Before recording",
      title: "Work backward from the decision",
      body: [
        "Close or cover the original. With the microphone off, ask whether the answer changes if the person, company and reference number change. For this writing exercise, none of them matter. All names and numbers in the illustration are fictional.",
        "A rare purchase, a small town and an exact date may identify someone even after a name disappears. When in doubt, invent a different product with the same decision or work entirely in your approved internal process."
      ]
    },
    {
      label: "An ordinary case",
      title: "Keep the quantity that matters",
      body: [
        "In an approved blank draft, dictate the reusable question in the illustration. Stop and read the words. Check that the task is to draft a reply to the buyer who wants one cup replaced. Keep the instruction to avoid delivery promises. You can also type it if people nearby should not overhear the scenario.",
        "If the buyer wants a refund instead, change the requested outcome. If policy requires an exact customer record to decide eligibility, handle that part in the authorized system. Use the assistant only for permitted wording."
      ]
    },
    {
      label: "Afterward",
      title: "Put the original away from the prompt",
      body: [
        "Review the proposed reply. Add any necessary customer details only inside the approved correspondence system. Editing the transcript afterward cannot undo audio processing that may already have happened."
      ]
    }
  ],
  cta: [
    "Swap the",
    "name twice.",
    "If the reply would stay the same, leave the name out. Now swap replacement for refund and check that the requested response changes."
  ],
  related: [
    "A028",
    "A124"
  ]
};
