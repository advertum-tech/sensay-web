import type { StorySource } from "./types";

export const story191: StorySource = {
  id: "A191",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Team discussions",
  headline: [
    "Record a decision by voice",
    "after an async discussion"
  ],
  summary: "Find the message that confirms the decision. Dictate the choice, the reason, the person responsible and a review date. Link to the confirmation so someone joining later can distinguish an agreement from an idea.",
  cover: {
    type: "anatomy",
    title: "Two decisions in the team channel",
    labels: [
      "Choice",
      "Reason",
      "Owner and review"
    ],
    examples: [
      {
        label: "Intake",
        parts: [
          "Use the form for new print requests. Existing emails stay with their owners.",
          "Two inboxes produced duplicate orders.",
          "Lee owns the form and will review duplicates on 6 June."
        ]
      },
      {
        label: "Stockroom",
        parts: [
          "Keep the spare labels beside the scanner.",
          "Both shifts need them at changeover.",
          "Pat will check the supply with both shifts on 9 June."
        ]
      }
    ]
  },
  lead: "Late on Tuesday someone suggested closing the print inbox. By the time the other office woke up, the suggestion had eight reactions. Halfway down the thread, the team confirmed the form for new jobs and left existing requests with their owners.",
  chapters: [
    {
      label: "The decision",
      title: "Find the words someone agreed to",
      body: [
        "Locate the confirmation from the person authorized to decide. Check whether Lee accepted responsibility and whether a review date was agreed. If you can find only a proposal, label it “Proposed” and ask for confirmation. A row of thumbs-up icons leaves the scope unclear."
      ]
    },
    {
      label: "The message",
      title: "Quote the limit",
      body: [
        "Dictate in an unsent reply. Pause after stating the choice. Add the reason and the review in a second take. Use a keyboard to insert the source link and check the owner’s name.",
        {
          label: "Example decision note",
          template: "Decision for new print jobs — use the shared request form. The two inboxes produced duplicate orders. Existing email requests stay with their current owner. Lee owns the form and will check the duplicate count on 6 June. Closing the inbox is still a proposal.\nConfirmation — [link to the agreed message]"
        },
        "In this example, the team confirmed how to handle existing requests as well. If the thread says nothing about them, turn that sentence into a question. Replace the bracketed text with the link and check that the team can open it. If you also quote the confirmation in a reply, keep your interpretation outside the quoted lines."
      ]
    }
  ],
  cta: [
    "Try an",
    "old request.",
    "A colleague has yesterday’s email order. Does your note tell them whether to enter it again? It should stay with its current owner."
  ],
  related: [
    "A315",
    "A178"
  ]
};
