import type { StorySource } from "./types";

export const story244: StorySource = {
  id: "A244",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Research briefs",
  headline: [
    "Dictate an AI research brief",
    "that shows its sources"
  ],
  summary: "Name the decision and the evidence you’ll accept. Set the places, dates and exclusions before asking for a comparison. Ask for a source beside each claim and a visible gap wherever the source doesn’t answer your question.",
  cover: {
    type: "mind-map",
    title: "Choosing a place to rehearse",
    topic: "Can we book a piano on Sunday?",
    branches: [
      {
        label: "Scope",
        detail: "Two named studios, one Sunday, 10 a.m. to noon local time."
      },
      {
        label: "Evidence",
        detail: "Use each studio’s own booking page and equipment list."
      },
      {
        label: "Exclude",
        detail: "Ignore reviews and general opening hours as proof of availability."
      },
      {
        label: "Report",
        detail: "Give a row per room, a link per finding and “unknown” for gaps."
      }
    ]
  },
  lead: "A studio’s homepage says “Open seven days.” Its equipment page shows a beautiful upright. Can a quartet actually rent the room with the piano on Sunday morning?",
  chapters: [
    {
      label: "The question",
      title: "Dictate the disqualifying detail",
      body: [
        "Say what would rule a room out. Here the quartet needs both a piano in that room and one continuous two-hour slot. A free hour in each of two rooms won’t work.",
        {
          label: "Brief for an assistant with web access",
          template: "Compare [studio A link] and [studio B link] for [Sunday date] from 10 a.m. to noon in [city] local time. We need one room for four players with a piano for the entire slot. Use only the studios’ own booking and equipment pages. Do not book anything.\n\nGive one row per room. Include capacity, piano, availability and time checked. Link each finding to the relevant page and quote the few words that support it. Mark any inaccessible or missing detail unknown. List what I need to ask the studio."
        }
      ]
    },
    {
      label: "The evidence",
      title: "Check one promising row yourself",
      body: [
        "Replace the brackets before sending. If the assistant can’t open the calendar, paste a dated excerpt yourself or leave that cell unknown. Follow the links in the strongest row. Make sure the room name on the equipment page matches the booking slot.",
        "A full calendar can change between the search and a phone call. Confirm the slot with the studio before anyone travels."
      ]
    }
  ],
  cta: [
    "Cover the",
    "room name.",
    "If the only evidence for a piano is an unlabeled photo, change the piano cell to unknown. Write the question that would fill it."
  ],
  related: [
    "A239",
    "A254"
  ]
};
