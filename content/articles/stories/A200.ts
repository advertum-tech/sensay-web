import type { StorySource } from "./types";

export const story200: StorySource = {
  id: "A200",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Research notes",
  headline: [
    "Dictate a research question",
    "before you settle on an answer"
  ],
  summary: "Say what you noticed, then name two possible explanations. Turn the observation into a question with a specific comparison and a result you can observe. Keep missing evidence in the note so your first guess stays open.",
  cover: {
    type: "mind-map",
    title: "Why are the back rows empty?",
    topic: "A rehearsal-room puzzle",
    branches: [
      {
        label: "Question",
        detail: "Among late arrivals with a choice of sections, does the share sitting in the last two rows vary with the rear door open or closed?"
      },
      {
        label: "First idea",
        detail: "People use the nearest seats to the open door."
      },
      {
        label: "Another idea",
        detail: "By the time they arrive, only front seats are free."
      },
      {
        label: "Missing evidence",
        detail: "Door position, seats available and row chosen at each arrival over four rehearsals"
      }
    ]
  },
  lead: "“The back rows are empty because nobody likes sitting there.” You can dictate that in one breath. It takes a few more to explain how you’d know whether anyone had a choice.",
  chapters: [
    {
      label: "The observation",
      title: "Name what you could have seen",
      body: [
        "Imagine looking at the room midway through rehearsal. Several seats in the back are empty. In a note, dictate just that observation. Add “I wonder if the door matters” and “Which seats were free when people walked in?” as separate lines.",
        "Choose a narrow group you could observe at the next four rehearsals. Call anyone entering after the scheduled start a late arrival. Define the back as the last two rows. Compare only arrivals with seats available both there and elsewhere."
      ]
    },
    {
      label: "The question",
      title: "Make room for a different answer",
      body: [
        {
          label: "Research note",
          template: "Question — Over the next four rehearsals, does the share of eligible late arrivals choosing the last two rows differ with the rear door open versus closed?\nInclude — Arrivals after the scheduled start with a choice between the back and other rows.\nRecord — Door state, seat availability and chosen section at each arrival. Count each arrival once without names.\nPossible explanations — Proximity to the entrance or limited seating choices.\nUnknown — Will both door states occur?"
        },
        "For each door state, divide the number choosing the back by all eligible arrivals in that state. If either state has no eligible arrivals, you have no share for that state. Leave the comparison open. A difference would still leave other explanations, such as a different room layout on one evening."
      ]
    }
  ],
  cta: [
    "Remove the",
    "choice.",
    "Suppose the only free chair is in the back. Mark that arrival as ineligible before you count anyone’s preferences."
  ],
  related: [
    "A201",
    "A244"
  ]
};
