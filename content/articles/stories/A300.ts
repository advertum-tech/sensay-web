import type { StorySource } from "./types";

export const story300: StorySource = {
  id: "A300",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Jira Cloud",
  headline: [
    "Dictate a Jira ticket",
    "with steps people can repeat"
  ],
  summary: "Choose the destination and work type first. Check the required fields in your Jira form, then dictate the steps, actual result and expected result as separate blocks in the description. Review the formatting before you create the ticket.",
  cover: {
    type: "mind-map",
    title: "A date filter defect",
    topic: "Jira work item",
    branches: [
      {
        label: "Routing",
        detail: "Choose the space and type. Check the required fields."
      },
      {
        label: "Summary",
        detail: "April date filter resets when the list is sorted."
      },
      {
        label: "Description",
        detail: "Keep ordered steps, observed behavior and expected dates separate."
      },
      {
        label: "Evidence",
        detail: "Use a permitted screenshot with the active filter visible."
      }
    ]
  },
  lead: "The screenshot shows May. The ticket says “April filter broken”. A colleague opens the list, chooses April and sees exactly what you expected. Nothing goes wrong until they sort a column.",
  chapters: [
    {
      label: "The fields",
      title: "Check your team’s form",
      body: [
        {
          intro: "In",
          link: "https://support.atlassian.com/jira-software-cloud/docs/create-a-work-item-and-a-subtask/",
          label: "Jira Cloud, select Create",
          outro: ". Choose the appropriate space and work type, such as Bug if available. Use the full form if the compact version hides details you need. Check required fields again after changing the type. Your team may require a component or environment."
        },
        "Enter a one-line summary. In the description click after the heading for steps, if the team has supplied one. Dictate each action separately, stopping to insert the next numbered line with the editor controls.",
        {
          label: "Description for a date filter",
          template: "1. Open a list with entries in April and May.\n2. Filter to April. Confirm only April rows are visible.\n3. Sort by name.\n\nObserved — May entries reappear.\nExpected — only April entries remain, ordered by name."
        }
      ]
    },
    {
      label: "The rendered list",
      title: "Count the actions",
      body: [
        "Look for three distinct steps and two results underneath. If pasting produced one paragraph or doubled the numbers, use the editor’s numbered list once and restore the breaks. Add a safe screenshot only if it helps show the state. Remove private data first.",
        "Check the created ticket once more. Someone reproducing the issue needs to know that sorting came last."
      ]
    }
  ],
  cta: [
    "Skip one",
    "step.",
    "Read the example without sorting. If you can still reproduce the problem, update the sequence to match what actually triggers it."
  ],
  related: [
    "A299",
    "A032"
  ]
};
