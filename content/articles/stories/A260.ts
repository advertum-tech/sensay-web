import type { StorySource } from "./types";

export const story260: StorySource = {
  id: "A260",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Interview editing",
  headline: [
    "Edit a transcript",
    "and keep the original wording"
  ],
  summary: "Keep the recording and raw export unchanged. In a working copy, check names and speaker changes against the audio and a reliable spelling source. Preserve false starts there. Put a smoother reading version in a separate, clearly labeled passage.",
  cover: {
    type: "before-after",
    title: "The guest starts speaking at 04:13 on the recording. The staff list says Noor.",
    before: {
      label: "Raw export",
      text: "04:11 Host — Who opened? Nora on Monday, sorry, Tuesday."
    },
    after: {
      label: "Edited by hand",
      text: "Verbatim\n04:11 Host — Who opened?\n04:13 Guest — Noor on Monday, sorry, Tuesday.\nReading version · paraphrase\n04:13 The guest said Noor opened on Tuesday."
    }
  },
  lead: "Suppose a guest answers before the interviewer finishes putting down a cup. The transcript puts both the question and the answer under Host. If you simply delete “sorry,” you’ll leave somebody opening the shop on two different days.",
  chapters: [
    {
      label: "Working transcript",
      title: "Listen through the change of voice",
      body: [
        "Keep the raw file under its original name and duplicate it for review. Play from 04:09 past the end of the answer. In this example you can hear the guest take over at 04:13, say “Noor” and correct Monday to Tuesday.",
        "Break the line at that handoff. Check the name against the guest’s confirmed staff list. A list can settle the spelling once you’ve identified the person. If both Nora and Noor work there and the name is muffled, keep “[name unclear, 04:13]” until you can ask.",
        {
          label: "Listening copy · Edited by hand",
          template: "04:11 Host — Who opened?\n04:13 Guest — Noor on Monday, sorry, Tuesday."
        }
      ]
    },
    {
      label: "Reading copy",
      title: "Decide what the correction tells you",
      body: [
        "For a short account of opening day, write “At 04:13 the guest said Noor opened on Tuesday.” Label it a paraphrase and keep the time. Leave the guest’s actual words in the listening copy.",
        "For a discussion about how well people remember the schedule, the correction itself matters. Use the full exchange, including Monday. If a later message says Wednesday, record it separately with its date. The recording still says Tuesday."
      ]
    }
  ],
  cta: [
    "Search for",
    "Monday.",
    "Find the rejected day in your listening copy and play through the correction. Can you hear whose answer it was?"
  ],
  related: [
    "A263",
    "A293"
  ]
};
