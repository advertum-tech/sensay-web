import type { StorySource } from "./types";

export const story189: StorySource = {
  id: "A189",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Presentation notes",
  headline: [
    "Turn a spoken thought",
    "into talking points"
  ],
  summary: "Record the point you want people to remember, one detail that supports it and a transition to the next slide. Cut the result until you can glance down once and keep talking.",
  cover: {
    type: "mind-map",
    title: "An argument for another pickup slot",
    topic: "Try Saturday pickup",
    branches: [
      {
        label: "Observation",
        detail: "Nine of twelve requests asked for a weekend."
      },
      {
        label: "Limit",
        detail: "One branch, one week. No specific weekend day was requested."
      },
      {
        label: "Feasibility",
        detail: "We can staff one Saturday next month."
      },
      {
        label: "Bridge",
        detail: "What would one Saturday trial cost?"
      }
    ]
  },
  lead: "“Here’s our chart, with Monday on the left and, um, all the requests down the side.” By the time you reach Friday the audience has counted the bars. They’re waiting to hear what you would do.",
  chapters: [
    {
      label: "The first take",
      title: "Turn your back on the chart",
      body: [
        "Imagine the slide disappears. What would you say to keep the meeting moving? Dictate that into a note. In this example you get “People keep asking for weekends, so I’d try Saturday.” That gives you a claim you can check.",
        "Look back at the source. Nine requests mention a weekend. They could all mean Sunday. Keep Saturday as a proposal and say why you chose it. Here the branch can staff one Saturday next month."
      ]
    },
    {
      label: "A cue card",
      title: "Cut until the numbers stand out",
      body: [
        {
          label: "Prompts for the speaker",
          template: "Nine of twelve requests — weekend pickup.\nOne branch, one week. No preference recorded for Saturday versus Sunday.\nWe can staff one Saturday next month. Try it once.\nWhat would that cost?"
        },
        "Speak from these lines once. You should be able to change the wording while keeping the numbers and the limit intact. Put the cost question at the bottom of the current slide’s notes. Start the next slide with the staffing estimate."
      ]
    }
  ],
  cta: [
    "Rehearse just",
    "the turn.",
    "Say the last sentence before advancing the slide. Does the first figure on the next slide answer that question?"
  ],
  related: [
    "A307",
    "A247"
  ]
};
