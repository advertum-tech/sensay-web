import type { StorySource } from "./types";

export const story185: StorySource = {
  id: "A185",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Shift notes",
  headline: [
    "Dictate a handover",
    "the next shift can use"
  ],
  summary: "Say which job is open, the last item you finished, why you stopped and the first action for the incoming shift. Copy the identifiers from the work list and check the boundary between done and waiting.",
  cover: {
    type: "anatomy",
    title: "Where the next shift starts",
    labels: [
      "Job",
      "State at handover",
      "Next action"
    ],
    examples: [
      {
        label: "Packing bench",
        parts: [
          "Pack order 64 at bench two.",
          "Boxes 1–8 are sealed. The label for box 9 is missing.",
          "Check the label tray for order 64, box 9. Keep box 9 open until the label arrives."
        ]
      },
      {
        label: "Photo desk",
        parts: [
          "Scan the coastal collection, tray C.",
          "Prints 01–17 are saved. Print 18 has no catalog number.",
          "Ask the archivist for the number on print 18 before scanning it."
        ]
      }
    ]
  },
  lead: "“Got through nine.” If you heard that at the packing bench, would you seal box nine or reach for ten? The empty label tray tells a different story from the stack of folded cartons.",
  chapters: [
    {
      label: "The boundary",
      title: "Read the last two rows",
      body: [
        "Look at the order sheet while you speak. Name the last sealed carton in one sentence. Start the next with the first open carton. If the spreadsheet says nine shipped and the box is open, flag the mismatch to the shift lead before handing over."
      ]
    },
    {
      label: "The pause",
      title: "Say what you’re waiting for",
      body: [
        "A label is missing. That is different from a broken printer. Leave out the explanation unless you checked it. In the shared shift log, dictate the two facts into a draft and add the order and box numbers from the sheet.",
        {
          label: "Handover for bench two",
          template: "Order 64, bench two. Boxes 1–8 are sealed. Box 9 is open because its label is missing. Check the tray for order 64, box 9. If the label is still missing at shift change, tell the shift lead and keep that box open."
        }
      ]
    },
    {
      label: "The readback",
      title: "Test the note without the room",
      body: [
        "Imagine the next person reads this before arriving at the bench. They need enough information to ask for the right label. Replace “that one by the tray” with the exact reference. Save the note in the log the incoming shift actually reads."
      ]
    }
  ],
  cta: [
    "Cover up",
    "the cartons.",
    "Read only the note and point to the first unfinished row on the order sheet. It should be box 9."
  ],
  related: [
    "A197",
    "A164"
  ]
};
