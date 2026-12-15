import type { StorySource } from "./types";

export const story253: StorySource = {
  id: "A253",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Writing prompts",
  headline: [
    "Dictate a question about",
    "a contract’s wording"
  ],
  summary: "Speak the reading task, then insert the exact clause from a permitted source. Ask for the words that allow two readings and one question for a reviewer. Keep legal interpretation and decisions with the person reviewing the contract.",
  cover: {
    type: "before-after",
    title: "A question about “its”",
    before: {
      label: "Spoken first draft",
      text: "Is this whole agreement safe to sign?",
      highlight: "safe to sign"
    },
    after: {
      label: "Focused prompt",
      text: "In “The studio will notify the agency after its review,” whose review could “its” mean? Give two readings and one question for the reviewer.",
      highlight: "whose review"
    }
  },
  lead: "The studio finishes a review on Monday. The agency finishes on Friday. A sentence about sending a notice gives both teams a reason to circle a different day.",
  chapters: [
    {
      label: "The quote",
      title: "Keep the original visible",
      body: [
        "Use this invented sentence in a blank draft. For real work, use only text and tools your organization permits. Leave restricted material out of an unapproved chat, including the clipboard.",
        {
          intro: "Dictate the instruction in your editor. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", you can speak the surrounding question into a text field and stop before inserting the quotation. Compare the pasted clause word for word. A speech tool might turn “its” into “it’s”, changing the problem."
        },
        {
          label: "Try the example",
          template: "Read this sentence for ambiguity. “The studio will notify the agency after its review.” Quote the ambiguous words. Give two possible readings using the nouns in the sentence. Ask one question that would distinguish them. Leave the final interpretation open."
        }
      ]
    },
    {
      label: "The check",
      title: "Name both possible owners",
      body: [
        "A useful answer points to “its review”. Under one reading the studio completes the review. Under the other the agency does. The follow-up can be as short as “Which team has to finish its review before the studio sends notice?”",
        "Reject an answer that adds a deadline or decides which wording binds the parties. Monday and Friday illustrate the difference. Neither day appears in the clause."
      ]
    }
  ],
  cta: [
    "Read the",
    "question aloud.",
    "Can the reviewer answer by naming one team? If so, send them the question alongside the verified quote through your approved channel."
  ],
  related: [
    "A342",
    "A257"
  ]
};
