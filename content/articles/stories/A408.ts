import type { StorySource } from "./types";

export const story408: StorySource = {
  id: "A408",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Routines",
  headline: [
    "Turn a spoken routine",
    "into a checklist"
  ],
  summary: "Talk through one real run in order. Turn each action into a line you can mark complete by looking at the result. Keep instructions for unusual cases beside the list so a half-finished job stays visible.",
  cover: {
    type: "before-after",
    title: "Closing a pottery studio",
    before: {
      label: "Spoken routine",
      text: "I wash the brushes, stand them in the rack and get the towels into the laundry bin."
    },
    after: {
      label: "Edited by hand",
      text: "□ No clay remains on the brushes.\n□ All brushes are in the rack.\n□ Used towels are in the laundry bin."
    }
  },
  lead: "A wet brush lying across the sink is a surprisingly good test of a closing checklist. If the only line says “Clean up,” would you tick it?",
  chapters: [
    {
      label: "Walkthrough",
      title: "Listen for the extra job after “and”",
      body: [
        "Suppose you close a pottery studio. At your desk, picture the last trip around the room and dictate the routine in order. “I wash the brushes, stand them in the rack and get the towels into the laundry bin.”",
        "Stop recording. Underline wash, stand and get. Write the end state of each on a separate line. A new helper might need to know where the laundry bin lives. Keep that direction in a note beside the checklist.",
        {
          label: "End of shift · Edited by hand",
          template: "[ ] No clay remains on the brushes.\n[ ] All brushes are in the rack.\n[ ] Used towels are in the laundry bin.\n\nLaundry bin location — under the folding table."
        }
      ]
    },
    {
      label: "Interrupted run",
      title: "Leave one brush by the sink",
      body: [
        "Imagine every brush is clean and the towels are in the bin. One clean brush lies beside the sink. Mark the first and third lines. The open space in the middle tells the next person exactly what’s left.",
        "If the routine requires an order, keep that condition in the line itself. A brush in the rack with clay still on it needs another wash. Recheck the rack after you put it back."
      ]
    }
  ],
  cta: [
    "Stop in",
    "the middle.",
    "Read the first two items of your own checklist. Describe a moment when only the first one deserves a check."
  ],
  related: [
    "A410",
    "A164"
  ]
};
