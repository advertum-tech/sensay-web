import type { StorySource } from "./types";

export const story124: StorySource = {
  id: "A124",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  updatedAt: "2026-12-15T16:23:33Z",
  topic: "Shared spaces",
  headline: [
    "Can you dictate in a busy office",
    "without picking up other voices?"
  ],
  summary: "You can reduce the risk by choosing a quieter spot and keeping the mic near you. You cannot count on isolating your voice. Type when the material is sensitive, others could be recorded without agreement or you can’t control who can hear you.",
  cover: {
    type: "mind-map",
    title: "Before opening the mic",
    topic: "Shared desk",
    branches: [
      {
        label: "Place",
        detail: "Move away from conversations or wait for a quieter interval."
      },
      {
        label: "Distance",
        detail: "Keep the mic near you within its working range."
      },
      {
        label: "Check",
        detail: "Use a staged test with permission and invented words."
      },
      {
        label: "Stop",
        detail: "Type when privacy or speech separation is uncertain."
      }
    ]
  },
  lead: "“Put the chairs in a circle” is an ordinary request for a workshop. “And order six pizzas” might be a colleague’s lunch plan. Both sentences could make sense in the same note.",
  chapters: [
    {
      label: "Before a test",
      title: "Decide whether speech belongs here",
      body: [
        "Check your workplace rules and the people within earshot. If you can’t arrange a permitted test away from bystanders, use the keyboard. A headset can still leave your words audible to the room.",
        "If you have a quiet space and a willing colleague, agree on two invented sentences. In an approved recorder, say the line about chairs while your colleague says the pizza line from a nearby seat. Both of you should know what’s being recorded and where it goes."
      ]
    },
    {
      label: "A useful failure",
      title: "Listen for lunch",
      body: [
        "Replay the sample. If you can hear the other sentence, try moving away from that seat and bring the mic closer within its recommended range. Repeat only with agreement. Clearer speech from you can still leave identifiable words from someone else.",
        {
          intro: "Even a clean result applies to that arrangement. For an actual busy room, save the spoken draft for a private break. The story of",
          storyId: "A421",
          label: "a whole office dictating",
          outro: " looks at the problem from the other desks."
        }
      ]
    }
  ],
  cta: [
    "Edit the",
    "order.",
    "If lunch turns up in the workshop note, remove it before sharing and finish by typing. Reconsider where to record next time."
  ],
  related: [
    "A249",
    "A123"
  ]
};
