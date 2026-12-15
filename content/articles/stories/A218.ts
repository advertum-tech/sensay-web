import type { StorySource } from "./types";

export const story218: StorySource = {
  id: "A218",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Pull requests",
  headline: [
    "Dictate a pull request",
    "from the finished diff"
  ],
  summary: "Read the final diff and dictate the change a reviewer will see, the reason for it and the checks you actually ran. Give untested behavior its own sentence.",
  cover: {
    type: "anatomy",
    title: "What can the reviewer rely on?",
    labels: [
      "Change",
      "Reason",
      "Evidence"
    ],
    examples: [
      {
        label: "Checked once",
        parts: [
          "The print view repeats the column headings on each page.",
          "Readers lost track of the columns on page two.",
          "In print preview I saw the headings on both pages. Paper output is untested."
        ]
      },
      {
        label: "No preview yet",
        parts: [
          "The print style requests repeated headings.",
          "Readers lost track of the columns on page two.",
          "I haven’t opened print preview. Please check both pages of a long table."
        ]
      }
    ]
  },
  lead: "“Printing works now” is a surprisingly expensive sentence. To believe it, I’d want to know which printer you used. You may have changed a single print style and looked at a PDF preview.",
  chapters: [
    {
      label: "The patch",
      title: "Start where the work ended",
      body: [
        {
          intro: "Suppose the original ticket also asked for page numbers. The final diff only changes how the table header prints. Open the comparison for the branches you intend to use. Check the direction against",
          link: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request",
          label: "GitHub’s pull request instructions"
        },
        "Keep the diff visible beside a blank draft. Speak the change from those lines. Add the problem it solves in the reader’s words. “By page two, I couldn’t tell which column was the tax.”"
      ]
    },
    {
      label: "The evidence",
      title: "Give one check its limits",
      body: [
        "Imagine you opened a two-page order report in print preview. You saw the same headings on pages one and two. Dictate that observation and name the browser you used. If you haven’t run the check, switch to the second example above and leave the browser out.",
        "Copy any test names from the actual run. If a check failed, say which one and what happened. Move the draft into the project’s description fields. Leave boxes for outstanding work unchecked."
      ]
    }
  ],
  cta: [
    "Read it as",
    "a reviewer.",
    "Circle each claim of success. Can you point to an observation for each one? Leave page numbers out of the list of changes."
  ],
  related: [
    "A219",
    "A229"
  ]
};
