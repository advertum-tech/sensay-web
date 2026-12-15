import type { StorySource } from "./types";

export const story299: StorySource = {
  id: "A299",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Linear",
  headline: [
    "Dictate a Linear issue",
    "without putting everything in the title"
  ],
  summary: "Open the issue form and enter a short title first. Move into the description before dictating context and acceptance checks. Review the team, status and visible line breaks before creating the issue.",
  cover: {
    type: "anatomy",
    title: "Two issues ready for review",
    labels: [
      "Title",
      "Description",
      "Acceptance check"
    ],
    examples: [
      {
        label: "Search",
        parts: [
          "Keep the search term on return",
          "Opening a result and returning clears the query.",
          "After searching for oak, open one result and return. The field still reads oak."
        ]
      },
      {
        label: "Printing",
        parts: [
          "Put page numbers on the packing list",
          "Staff mix up sheets from long orders.",
          "Print a two-page order. Each sheet shows its position and the total."
        ]
      }
    ]
  },
  lead: "“Keep the search term when I open a result and come back because I keep having to remember which variety of oak I was looking at.” That’s a decent first take. It makes a difficult title to scan in a list.",
  chapters: [
    {
      label: "The form",
      title: "Choose the team first",
      body: [
        {
          intro: "In the desktop interface, use",
          link: "https://linear.app/docs/creating-issues",
          label: "Linear’s issue creation control",
          outro: " or press C outside a text field. Choose the team and any template you need. Check the initial status and read the prompts in the description before entering anything."
        },
        "Put “Keep the search term on return” in the title. Click in the description below the relevant prompt. If the template already includes an acceptance section, preserve it."
      ]
    },
    {
      label: "The second take",
      title: "Use a real query",
      body: [
        "Dictate the situation first. Stop, create a separate paragraph in the editor and describe one example a tester can repeat.",
        {
          label: "Description for the search issue",
          template: "Opening a result and returning to search clears the query. I have to enter it again to compare another result.\n\nAcceptance check — Search for oak. Open one result and return to the list. The search field should still contain oak."
        },
        "Read the title in isolation. If the reproduction steps landed there, move them to the description, keeping the title short. Check the paragraph break and exact search term before creating the issue."
      ]
    }
  ],
  cta: [
    "Run the",
    "oak example.",
    "Follow the steps to the last screen. The content of the search field alone should settle whether the check passes."
  ],
  related: [
    "A221",
    "A300"
  ]
};
