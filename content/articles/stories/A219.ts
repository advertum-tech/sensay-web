import type { StorySource } from "./types";

export const story219: StorySource = {
  id: "A219",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  updatedAt: "2026-12-15T16:23:33Z",
  topic: "Review comments",
  headline: [
    "Dictate a code review comment",
    "the author can check"
  ],
  summary: "Attach the comment to the relevant change. Copy the exact name from the diff, then dictate a triggering input, its consequence and a question the author can answer.",
  cover: {
    type: "before-after",
    title: "A comment on the filter line",
    before: {
      label: "First impression",
      text: "This looks wrong. Could we fix the filter?"
    },
    after: {
      label: "Ready to review",
      text: "With a minimum of 0, I think this condition skips the lower bound. Would a balance of −2 still show up?",
      highlight: "a balance of −2"
    }
  },
  lead: "You notice a line that seems to treat zero as an empty setting. Before recording a long explanation about truthiness, find the smallest balance that would settle the question.",
  chapters: [
    {
      label: "The line",
      title: "Let the diff carry the coordinates",
      body: [
        {
          intro: "In this JavaScript example, the new condition is “if (minBalance)”. The filter inside it is supposed to hide balances below the chosen minimum. Use the line control under Files changed, as shown in",
          link: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/commenting-on-a-pull-request",
          label: "GitHub’s guide to review comments"
        },
        "Copy minBalance from the diff if you need to refer to it in your draft. Dictate the example aloud. “I set the minimum to zero. Should a negative balance still appear?” Check the sign in the actual comment. A missing minus changes the test."
      ]
    },
    {
      label: "The contract",
      title: "Check what zero means here",
      body: [
        "With numeric zero, that branch won’t run. Another part of the program could still filter the list. If you’ve only read the patch, keep the question in the graphic. If you ran it and saw the negative row, describe the result and the input type.",
        "Now suppose the field passes the string “0”. A nonempty string takes the branch. Ask where conversion happens before recommending a different condition. A useful answer may be a link to the form code."
      ]
    }
  ],
  cta: [
    "Try one",
    "boundary.",
    "Check the comment against a row with exactly zero. The proposed lower bound should keep that row and hide −2."
  ],
  related: [
    "A218",
    "A227"
  ]
};
