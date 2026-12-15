import type { StorySource } from "./types";

export const story221: StorySource = {
  id: "A221",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Acceptance criteria",
  headline: [
    "Dictate a feature rule",
    "a tester can verify"
  ],
  summary: "Speak the starting condition, the event and the visible outcome as one rule. Keep the steps used to test that rule in a separate paragraph. Include a case on each side of the limit.",
  cover: {
    type: "before-after",
    title: "A full guest list",
    before: {
      label: "First request",
      text: "Make sure we don’t let too many people in.",
      highlight: "too many"
    },
    after: {
      label: "Acceptance criterion",
      text: "When a list has 12 confirmed guests, adding another guest leaves the list with exactly the same 12 guests and displays “Guest limit reached”.",
      highlight: "leaves the list with exactly the same 12 guests"
    }
  },
  lead: "Someone testing the guest list stops at eleven names. The developer stops at twelve. Both tell you the limit works. Neither has tried to add the next person.",
  chapters: [
    {
      label: "The rule",
      title: "Describe the result without the clicks",
      body: [
        "Imagine the thirteenth name is on the clipboard. With your cursor in the ticket description, dictate what the organizer should see after trying to add it. Stop before naming menus or buttons. An implementation could change those controls and still satisfy the rule.",
        "Read the result back with the number in front of you. “It shows a warning” leaves room for a warning that arrives after the extra guest has already been saved."
      ]
    },
    {
      label: "The test",
      title: "Approach the limit from below",
      body: [
        "The example assumes every entry is confirmed and the names are distinct. Include the last allowed addition as a positive case. Keep the test data out of the acceptance sentence.",
        {
          label: "Ticket draft",
          template: "Rule — A list holds up to 12 confirmed guests. At capacity, another addition is refused, the list stays unchanged and “Guest limit reached” appears.\n\nTest — Start with 11 confirmed guests. Add Robin and verify 12. Note all 12 names. Try to add Drew. Verify the warning and check that the list still contains exactly those 12 names."
        },
        "If Robin is refused, the last allowed addition failed. If Drew replaces Robin, the total still looks right. That’s why the names matter."
      ]
    }
  ],
  cta: [
    "Try the",
    "replacement case.",
    "Imagine the count reads 12 but Robin is missing. Which words in the rule show the feature failed?"
  ],
  related: [
    "A299",
    "A229"
  ]
};
