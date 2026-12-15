import type { StorySource } from "./types";

export const story164: StorySource = {
  id: "A164",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Action items",
  headline: [
    "Dictate a list",
    "people can act on"
  ],
  summary: "Speak one action at a time. Include the owner and deadline when you know them. Once the words arrive, give each action its own line and mark any missing decision. Check that the list still says who agreed to what.",
  cover: {
    type: "before-after",
    title: "How the organizer split one sentence",
    before: {
      label: "Spoken",
      text: "Bea will collect the keys by noon and we still need someone to return them by five."
    },
    after: {
      label: "Two tasks",
      text: "1. Bea will collect the keys by noon. 2. Owner needed to return them by five.",
      highlight: "Owner needed"
    }
  },
  lead: "A community hall has one key ring. The person picking it up will be on a train by three. “Bea will handle the keys” leaves you with a very long walk to the station.",
  chapters: [
    {
      label: "The handoff",
      title: "Say the second verb",
      body: [
        "In a blank note, record “Bea will collect the keys by noon.” Stop and wait for the sentence. Start a new line yourself and dictate “Someone still needs to return the keys by five.” Finish the take before adding bullets with the keyboard.",
        "Read just the verbs. Collect and return are different jobs. Add a visible question wherever a decision is missing. Here’s the organizer’s edited note for the same afternoon.",
        {
          label: "Key handoff",
          template: "Hall keys\n- Collect by noon — Bea\n- Return by 5 p.m. — Who can take this?"
        }
      ]
    },
    {
      label: "A late volunteer",
      title: "Change only the open item",
      body: [
        "Dev offers to drive Bea to the station. That doesn’t settle the return trip for the keys. Leave the question open until someone agrees to it.",
        "If Dev later confirms “I’ll take the keys back by four,” replace the question with Dev’s name. Keep the hall’s five o’clock deadline and add four as Dev’s planned return time. That distinction matters if the train is late."
      ]
    }
  ],
  cta: [
    "Read it",
    "backward.",
    "Start with the return item. Can you tell who has the keys at four, or is a handoff still missing? Add where Bea will leave them if needed."
  ],
  related: [
    "A245",
    "A172"
  ]
};
