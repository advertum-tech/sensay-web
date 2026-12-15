import type { StorySource } from "./types";

export const story229: StorySource = {
  id: "A229",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Test design",
  headline: [
    "Dictate test scenarios",
    "before writing test code"
  ],
  summary: "Speak the starting state, one action and a result you can inspect. Reset the state and change one condition to test the edge of the rule. Write the assertions after both outcomes are clear.",
  cover: {
    type: "anatomy",
    title: "Who gets the last seat?",
    labels: [
      "Given",
      "When",
      "Then"
    ],
    examples: [
      {
        label: "One left",
        parts: [
          "A class has one place left. Jo has no booking.",
          "Jo books once.",
          "Jo is confirmed. Zero places remain."
        ]
      },
      {
        label: "Full",
        parts: [
          "A class has zero places left. Jo has no booking.",
          "Jo books once.",
          "Jo joins the waiting list. Zero places remain."
        ]
      }
    ]
  },
  lead: "“The last place should work properly” sounds fine until two people try to write the test. One checks the counter. The other checks a confirmation. You need both to catch a booking that reduces capacity and puts the customer on the waiting list.",
  chapters: [
    {
      label: "A rule",
      title: "Speak the outcome before naming a button",
      body: [
        "In our fictional class, a valid booking takes an available place. A full class sends new applicants to a waiting list. Assume Jo is eligible, has no earlier request and nobody else is booking.",
        "In a note, dictate the first case from the diagram in three short phrases. Stop after the result. Underline the status and the number. If either is missing, someone could implement a passing test for only half of the rule."
      ]
    },
    {
      label: "A boundary",
      title: "Run the story again from scratch",
      body: [
        "For the second case, start with a fresh class that is already full. Give Jo the same clean account state. Reusing the first booking would test what happens to a duplicate request.",
        "Imagine the second run returns “Confirmed” with zero places left. The counter passes. The status fails. Copy the exact status values from your project when turning these sentences into assertions. If the product rejects requests instead of keeping a waiting list, rewrite the second expectation first."
      ]
    }
  ],
  cta: [
    "Break one",
    "assertion.",
    "Keep the status correct but set the remaining count to −1. Make sure your test description catches that failure too."
  ],
  related: [
    "A219",
    "A239"
  ]
};
