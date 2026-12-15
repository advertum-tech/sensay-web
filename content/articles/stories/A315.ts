import type { StorySource } from "./types";

export const story315: StorySource = {
  id: "A315",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Forum replies",
  headline: [
    "Dictate a forum reply",
    "around two quotes"
  ],
  summary: "Insert each quotation with the forum’s quote tool or its supported markup. Close the quote before dictating your reply. Preview the whole message and check that each answer sits outside the quoted text.",
  cover: {
    type: "anatomy",
    title: "Two replies in one thread",
    labels: [
      "Quoted words",
      "Your reply",
      "Boundary check"
    ],
    examples: [
      {
        label: "Rin on the route",
        parts: [
          "“Does the ride start at the station?”",
          "We meet at the east exit.",
          "The exit belongs in my reply, outside Rin’s quote."
        ]
      },
      {
        label: "Bo on the time",
        parts: [
          "“Are we leaving at nine?”",
          "We leave at 9:15.",
          "The corrected time belongs to me, outside Bo’s quote."
        ]
      }
    ]
  },
  lead: "Rin asks where the ride begins. Bo asks about the time. Your reply looks fine in the editor. In preview it looks as though Bo has both asked and answered the second question.",
  chapters: [
    {
      label: "The quotation",
      title: "Copy only what was written",
      body: [
        "Use the forum’s Quote action on Rin’s sentence. Preserve its attribution and source link if the forum supplies one. In a visual editor put the cursor on a new paragraph outside the quote. Dictate “We meet at the east exit.” Stop before you insert Bo’s question.",
        {
          intro: "If the editor supports",
          link: "https://spec.commonmark.org/current/",
          label: "CommonMark block quotes",
          outro: ", you can use the layout below. A blank line separates each quoted paragraph from your answer. A line break alone can leave a continuation inside the quote."
        },
        {
          label: "Markdown for the practice thread",
          template: "Rin asked\n\n> Does the ride start at the station?\n\nWe meet at the east exit.\n\nBo asked\n\n> Are we leaving at nine?\n\nWe leave at 9:15."
        }
      ]
    },
    {
      label: "The preview",
      title: "Read the shaded parts first",
      body: [
        "Open Preview if available. Each quoted block should end with a question mark. The meeting point and the time should appear in ordinary reply text. Check the numerals against the ride notice before posting.",
        "If you see literal greater-than signs, the editor may use a different format. Switch to its quote controls and verify the two boundaries again."
      ]
    }
  ],
  cta: [
    "Count the",
    "answers.",
    "Read only the words outside the quoted blocks. They should give the east exit and 9:15 without attributing either answer to the riders."
  ],
  related: [
    "A257",
    "A169"
  ]
};
