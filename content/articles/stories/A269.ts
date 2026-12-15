import type { StorySource } from "./types";

export const story269: StorySource = {
  id: "A269",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Meeting records",
  headline: [
    "Write meeting minutes",
    "from a transcript"
  ],
  summary: "Build the minutes around the agenda. Record attendance, the outcome of each item and only the assignments people accepted. Mark the document as a draft, circulate it for corrections and record approval under your group’s procedure.",
  cover: {
    type: "anatomy",
    title: "Minutes of a garden committee meeting",
    labels: [
      "Agenda item",
      "Decision or status",
      "Confirmed action"
    ],
    examples: [
      {
        label: "Item 1",
        parts: [
          "Opening hours",
          "On Saturdays in June 2027, close at 6 PM instead of 4 PM.",
          "Pia will update the gate sign by May 29."
        ]
      },
      {
        label: "Item 2",
        parts: [
          "Evening events",
          "Deferred until the next meeting.",
          "No assignment accepted."
        ]
      }
    ]
  },
  lead: "“Pia will change the sign” is a perfectly good task. Suppose another volunteer asks why the gate will close later on Saturdays and whether the same hours apply on Fridays. You need the decision that gave the task its meaning.",
  chapters: [
    {
      label: "Evidence",
      title: "Return to the chair’s closing words",
      body: [
        "Use the agenda and attendance record beside the transcript. In this example the chair sums up at 18:20. The group agrees to extend Saturday closing from 4 PM to 6 PM for June. At 18:34 Pia agrees to change the sign by May 29.",
        "Later someone suggests Friday evening events. The chair defers the item at 26:10. Check the audio or ask the chair if it’s unclear whether a proposal passed. Include motions, votes and other details your group requires from its records."
      ]
    },
    {
      label: "Draft",
      title: "Give each agenda item an outcome",
      body: [
        {
          label: "Minutes for review · Edited by hand",
          template: "Garden committee · May 20, 2027 · Clubhouse\nDraft for review · Chair Kim · Minutes by Ali\nPresent — Kim, Ali, Pia\n\n1. Opening hours\nAgreed — Close at 6 PM instead of 4 PM on Saturdays in June 2027. Other days unchanged.\nAction — Pia to update the gate sign by May 29, 2027.\nRecording reference — 18:20–18:34\n\n2. Evening events\nDeferred to the next meeting. No assignment accepted.\nRecording reference — 26:10\n\nApproval — Pending. Record date and approving body here."
        }
      ]
    },
    {
      label: "Approval",
      title: "Resolve the Friday question",
      body: [
        "Send the draft to the authorized reviewers. Ask Pia to confirm the deadline and the chair to check the scope. A correction from Pia about her task settles only that line. Keep the draft label until the committee completes its approval step.",
        "If the group adopts Friday hours at the next meeting, record that decision there. The May minutes should still show when Friday was deferred."
      ]
    }
  ],
  cta: [
    "Check a",
    "blank assignment.",
    "Find the deferred item in your draft. Can a volunteer tell whether anyone agreed to organize Friday events?"
  ],
  related: [
    "A051",
    "A262"
  ]
};
