import type { StorySource } from "./types";

export const story220: StorySource = {
  id: "A220",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "GitHub issues",
  headline: [
    "Dictate a GitHub issue",
    "someone else can reproduce"
  ],
  summary: "Start with the repository’s issue form. Dictate a numbered path from a known starting state and include the smallest shareable input that still fails. Put the result and the expectation in the fields provided.",
  cover: {
    type: "flowchart",
    title: "What belongs in the report?",
    steps: [
      {
        label: "Form",
        detail: "Choose the bug template if offered. Check required fields."
      },
      {
        label: "Steps",
        detail: "In an empty list, import the sample as a CSV with a header."
      },
      {
        label: "Sample",
        detail: "Use one quoted name containing a comma. Compare with a plain name."
      }
    ]
  },
  lead: "Here’s a little mystery for a fictional contact importer. A hundred contacts fail to load. After reducing the file, you’re left with a single name and a punctuation mark.",
  chapters: [
    {
      label: "The form",
      title: "Read the questions first",
      body: [
        {
          intro: "Check for an existing report. If the project accepts issues, open Issues and New issue. Follow the project’s directions. As",
          link: "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue",
          label: "GitHub’s issue guide",
          outro: " illustrates, a repository may offer different templates."
        },
        "Use a scratch draft. Dictate a title such as “Import splits a quoted surname at the comma.” Copy your version from the app. If the form asks for steps and expected behavior separately, keep each answer in its own box."
      ]
    },
    {
      label: "The sample",
      title: "Give the reader two lines",
      body: [
        "Here the importer promises to support quoted CSV fields. Copy this fictional file into a plain text editor. Save it as names.csv with both straight quotes intact.",
        {
          label: "Example CSV file",
          template: "name\n\"Lee, Robin\""
        },
        "Dictate the steps one at a time and number them by hand. “1. Start with an empty contact list. 2. Choose Import CSV and select names.csv. 3. Treat row one as headers and open the preview.”",
        "Expect one cell containing Lee, Robin. In this example the preview shows two cells. Replace the entire second line with Robin and preview again. If that still splits, broaden the title and report both results."
      ]
    }
  ],
  cta: [
    "Replay the",
    "draft.",
    "Start from the file in the issue. Verify the line break and both quotes survived formatting. Remove any private data before posting."
  ],
  related: [
    "A032",
    "A213"
  ]
};
