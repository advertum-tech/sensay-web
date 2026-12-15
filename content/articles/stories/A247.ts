import type { StorySource } from "./types";

export const story247: StorySource = {
  id: "A247",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Slide outlines",
  headline: [
    "Use voice input to request",
    "exactly three slides"
  ],
  summary: "Dictate the audience, the decision and the total slide count, including any title or closing slides. Give each slide one job. Ask for the outline as numbered lines so you can check the structure before designing the deck.",
  cover: {
    type: "mind-map",
    title: "A pitch to the library committee",
    topic: "Approve a Saturday trial",
    branches: [
      {
        label: "Slide 1",
        detail: "Show the gap between closing time and the end of class."
      },
      {
        label: "Slide 2",
        detail: "Describe a one-hour extension on one Saturday."
      },
      {
        label: "Slide 3",
        detail: "Ask for a vote on the trial and name the date."
      }
    ]
  },
  lead: "The assistant gives you three slides of substance, a welcome screen and a thank-you. Your slot at the committee meeting allows three slides altogether. The first minute is already gone by the time you reach the problem.",
  chapters: [
    {
      label: "The audience",
      title: "Put the vote in your first sentence",
      body: [
        "Start a voice draft with “The library committee needs to decide whether to test later Saturday hours.” Then add the facts the committee will hear. In this example the library closes at four and a nearby class finishes at half past four.",
        {
          label: "Three-line outline request",
          template: "Give the library committee exactly three numbered lines, one per slide. Each line needs a heading and one supporting sentence. No separate cover, closing slide or speaker notes. Use only these facts.\n\n1. Show the timing gap. The library closes at 4 p.m. on Saturdays and class ends at 4:30 p.m.\n2. Describe the trial. Stay open until 5 p.m. on Saturday, 8 May.\n3. Ask the committee to vote on that single date. No permanent change is proposed."
        }
      ]
    },
    {
      label: "The count",
      title: "Read the headings as a sequence",
      body: [
        "Read just the headings. “Opening hours”, “Saturday hours” and “Library hours” could appear in any order. Try “Class ends after closing”, “One extra hour on 8 May” and “Approve the trial?” The last heading gives the committee a decision it can make.",
        {
          intro: "If a cost estimate appears, flag it for research. The spoken brief gave the assistant no figures for staffing. Write a separate",
          storyId: "A244",
          label: "research brief",
          outro: " asking which published pay schedule, if any, covers that Saturday."
        }
      ]
    }
  ],
  cta: [
    "Drop the",
    "last slide.",
    "Read the first two headings aloud. If nobody knows what to vote on, you’ve identified exactly what slide three needs to do."
  ],
  related: [
    "A189",
    "A252"
  ]
};
