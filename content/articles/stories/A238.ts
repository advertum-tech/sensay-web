import type { StorySource } from "./types";

export const story238: StorySource = {
  id: "A238",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "AI cleanup",
  headline: [
    "What AI dictation",
    "can change in a sentence"
  ],
  summary: "AI cleanup can remove a false start or rewrite a request. Before sending, check which number survived and what the word “don’t” applies to. A transcript of the original speech gives you something to compare with the polished version.",
  cover: {
    type: "before-after",
    title: "One correction, two decisions",
    before: {
      label: "Spoken example",
      text: "Reserve twelve, sorry, twenty places. Don’t include lunch.",
      highlight: "twelve, sorry,"
    },
    after: {
      label: "Edited by hand",
      text: "Reserve twenty places. Don’t include lunch.",
      highlight: "twenty"
    }
  },
  lead: "A reservation clerk needs a headcount and a decision about lunch. Only one of those decisions changes while you speak.",
  chapters: [
    {
      label: "The reference",
      title: "Write down the two decisions first",
      body: [
        "For this exercise the intended order is twenty places, no lunches. Say “Reserve twelve, sorry, twenty places. Don’t include lunch.” Keep a plain transcript alongside the processed version. Even a raw recognizer can miss a word, so the two decisions you wrote down remain the reference."
      ]
    },
    {
      label: "Two controls",
      title: "Change how much editing happens",
      body: [
        {
          intro: "On Mac or Windows, check",
          link: "https://docs.wisprflow.ai/articles/4283510616-Auto-Cleanup%3A-control-how-much-Flow-edits-your-dictation",
          label: "Auto Cleanup in Wispr Flow",
          outro: ". Compare a raw transcript with a cleaned take if your version exposes both choices. Record the setting next to the result. A repeated take can sound slightly different."
        },
        {
          intro: "In",
          link: "https://superwhisper.com/models",
          label: "Superwhisper",
          outro: ", compare simple transcription with a mode that passes the transcript to a language model if your plan includes one. Keep the destination and request the same. A change already present in the first transcript can’t be pinned on the rewriting step alone."
        }
      ]
    },
    {
      label: "The reader",
      title: "Imagine paying the invoice",
      body: [
        "“Reserve twenty places. Include lunch.” That hypothetical rewrite has excellent punctuation and twenty unwanted meals. “Reserve twelve or twenty places” leaves the clerk to choose. Neither is ready.",
        "A hand edit can be as short as “Twenty places, no lunch.” If you routinely need to recover negatives, keep cleanup light for orders and use stronger editing only on a copy you can compare."
      ]
    }
  ],
  cta: [
    "Count the",
    "lunches.",
    "Read the finished message to someone who hasn’t heard the recording. Ask how many seats and meals they would book."
  ],
  related: [
    "A172",
    "A414"
  ]
};
