import type { StorySource } from "./types";

export const story301: StorySource = {
  id: "A301",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Trello",
  headline: [
    "Turn one spoken sentence",
    "into a Trello checklist"
  ],
  summary: "Dictate the jobs into a scratch note. Put each action on its own line, then paste the lines together into Add an item on a checklist inside the card. Verify that every action has its own checkbox.",
  cover: {
    type: "mind-map",
    title: "One card for opening night",
    topic: "Trello card",
    branches: [
      {
        label: "Description",
        detail: "Keep the room number and opening time here."
      },
      {
        label: "Comment",
        detail: "Tell the team that the key arrived."
      },
      {
        label: "Checklist",
        detail: "Give each remaining job its own box."
      }
    ]
  },
  lead: "“The key came, so open room seven, switch on the projector and put the signs outside.” By the time the doors open, you’ll want to check off two of those jobs while somebody is still looking for the signs.",
  chapters: [
    {
      label: "The sentence",
      title: "Split it by what can finish",
      body: [
        "Keep “the key arrived” for a comment if the team needs the news. Leave room and time details in the card description. In a separate note, dictate the three jobs. Stop the microphone and use the keyboard to put a line break between them.",
        {
          label: "Paste these three lines together",
          template: "Open room 7\nSwitch on the projector\nPut the signs outside"
        }
      ]
    },
    {
      label: "The card",
      title: "Paste inside the checklist",
      body: [
        "Open the existing card. Under Checklist, create a list called “Before doors open” or find the one already there. Choose the option to add an item. Paste the three lines in one go and submit them.",
        {
          intro: "",
          link: "https://support.atlassian.com/trello/docs/adding-checklists-to-cards/",
          label: "Trello splits pasted lines into checklist items",
          outro: ". A comma in a single sentence won’t give you that separation. If you see one long item, edit it down to the first job and add the other two individually. Check for stray bullets if the text came from a formatted list."
        }
      ]
    }
  ],
  cta: [
    "Find the",
    "unfinished sign.",
    "In a practice card, tick the first two boxes. “Put the signs outside” should be the only job left on that list."
  ],
  related: [
    "A302",
    "A185"
  ]
};
