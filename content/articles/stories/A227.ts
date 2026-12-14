import type { StorySource } from "./types";

export const refactor: StorySource = {
  id: "A227",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Developer workflows",
  headline: ["Dictate a clearer", "refactoring request"],
  summary: "Dictate the change, the behavior to preserve and a test that would catch a mistake. Paste existing names from your editor so they match the code.",
  cover: {
    type: "anatomy", title: "A request in three parts",
    labels: ["Change", "Preserve", "Verify"],
    examples: [
      { label: "List", parts: ["Extract the sort helper.", "Keep ties in input order.", "Test equal scores."] },
      { label: "Form", parts: ["Share the validator.", "Keep the error wording.", "Test a blank name."] },
      { label: "Report", parts: ["Move the formatter.", "Keep trailing zeros.", "Check that 2 prints as 2.00."] },
    ],
  },
  lead: "“Clean up the leaderboard” leaves an important question unanswered. If two people finish with the same score, who appears first?",
  chapters: [
    {
      label: "Say it",
      title: "Describe the smallest useful move",
      body: [
        "Imagine a leaderboard component that sorts the players and draws the rows. You want to reuse the sorting code on a second screen someday. The ranking rules already work.",
        "Click into a prompt or a blank note. Hold your Sensay shortcut and say this in one pass.",
        { quote: "Pull the ranking logic into a helper. Keep tied players in their original order and leave the input list untouched. Leave the second screen for later." },
        "Release the key. Read the last sentence back. It’s easy for a coding assistant to take your reason for a change as a request to build the next feature.",
      ],
    },
    {
      label: "Name it",
      title: "Paste what already exists",
      body: [
        "Suppose the component in your editor is called LeaderboardTable. Copy that exact spelling and paste it into the request. For the new helper, choose a name that fits the project. We’ll use rankPlayers.",
        { intro: "If you said “sort the list, actually, return a sorted copy,”", storyId: "A176", label: "remove the abandoned instruction", outro: ". Those two operations can have very different effects on another screen that still uses the original list." },
      ],
    },
    {
      label: "Test it",
      title: "Put Zoe before Ana on purpose",
      body: [
        "Players with the most points come first. Players on equal points stay in the order they arrived. Give the assistant an example where a plausible shortcut breaks that rule.",
        { quote: "Input — Zoe 8, Eli 9, Ana 8.\nExpected order — Eli, Zoe, Ana." },
        "If the new implementation sorts ties alphabetically, Ana jumps ahead of Zoe. Put Ana first in the input and the same bug slips through. Also check the original list after sorting. A screen can show the right result even when the code has changed the input.",
      ],
    },
    {
      label: "Review it",
      title: "Run the test before moving the code",
      body: [
        "Here’s the assembled prompt. Replace the two example names with yours.",
        { label: "A refactoring prompt", template: "Extract the ranking logic from LeaderboardTable into a helper called rankPlayers. Leave the second screen alone.\n\nSort by descending score. Preserve input order for ties and leave the original list unchanged.\n\nBefore changing the implementation, add a test for the existing behavior. Use Zoe 8, Eli 9, Ana 8. Expect Eli, Zoe, Ana. Check that the input still reads Zoe, Eli, Ana.\n\nRun the test against the current code. If it fails, stop and show me the difference. If it passes, extract the helper and run the test again. Report what actually ran." },
        "Check the test output yourself and read the diff. If the patch also rewrites row styling or changes how scores are loaded, ask for a smaller change you can verify independently.",
      ],
    },
  ],
  cta: ["Talk through", "the next change.", "Dictate one rule your code must preserve, then paste the exact component name."],
  related: ["A029", "A363"],
};
