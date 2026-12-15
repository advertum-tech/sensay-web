import type { StorySource } from "./types";

export const story204: StorySource = {
  id: "A204",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Fiction notes",
  headline: [
    "Dictate character notes",
    "that connect two scenes"
  ],
  summary: "Give each scene a place, a goal and a change in what the character knows. Compare the end of one scene with the beginning of the next. If an action needs information the character lacks, move the discovery or change the action.",
  cover: {
    type: "mind-map",
    title: "When can Inez know the locker number?",
    topic: "Inez at the station",
    branches: [
      {
        label: "Character",
        detail: "Inez knows her brother left a parcel somewhere in the station."
      },
      {
        label: "Motive",
        detail: "She wants to collect it before his train leaves."
      },
      {
        label: "Scene one",
        detail: "In the ticket hall she gets a sealed envelope. She can see no number."
      },
      {
        label: "Scene two",
        detail: "On the platform she opens it and learns the parcel is in locker 18."
      }
    ]
  },
  lead: "Inez checks locker 18, finds it locked and goes to the platform. There she opens an envelope and learns which locker to check. The author knew the number all along. When did Inez find out?",
  chapters: [
    {
      label: "The character card",
      title: "Dictate only what she knows",
      body: [
        "In a writing note, say “Inez wants the parcel before her brother’s train leaves. She knows it’s somewhere in the station.” Stop. Put your own knowledge of locker 18 on a separate line marked “Author only.”",
        "Give the two locations their own headings. Dictate what enters her hands in the ticket hall and what she learns on the platform. Keep the envelope sealed until the second scene for this version.",
        {
          label: "Continuity note, edited by hand",
          template: "Goal — Collect the parcel before the train leaves.\nAuthor only at the start — The parcel is in locker 18.\nTicket hall — Inez accepts a sealed envelope and scans the rows of lockers. She still lacks the number.\nPlatform — She opens the envelope, reads “18” and heads back to the lockers."
        }
      ]
    },
    {
      label: "The repair",
      title: "Decide which moment to keep",
      body: [
        "If the reveal belongs on the platform, replace the early visit to locker 18 with the glance across the rows. If the locked door matters more, have her open the envelope in the ticket hall before she tries it. Change the platform scene too. She can worry about the missing key there.",
        "Read only Inez’s actions and discoveries in order. The first mention of a specific locker in her actions now follows a source for the number."
      ]
    }
  ],
  cta: [
    "Move the",
    "discovery.",
    "Suppose her brother texts “18” before she enters the station. Which scene can keep the locked door, and where should the number stop being a surprise?"
  ],
  related: [
    "A203",
    "A205"
  ]
};
