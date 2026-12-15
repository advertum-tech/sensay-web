import type { StorySource } from "./types";

export const story401: StorySource = {
  id: "A401",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Team demos",
  headline: [
    "Show coworkers how to dictate",
    "in the app they already use"
  ],
  summary: "Use a practice draft in your team’s usual app. Demonstrate one sentence and one correction, then let a coworker try a different update without coaching. Keep the team’s normal review and posting steps.",
  cover: {
    type: "flowchart",
    title: "A dispatch board rehearsal",
    steps: [
      {
        label: "Open a draft",
        detail: "Use the comment box on a practice card with no live recipients."
      },
      {
        label: "Dictate",
        detail: "Enter “The crates are at the front desk.” Stop recording."
      },
      {
        label: "Correct",
        detail: "Change “front” to “side” in the draft and read it back."
      },
      {
        label: "Trade places",
        detail: "Have a coworker enter a new location and correct it before posting anything."
      }
    ]
  },
  lead: "Imagine showing a dispatch team a perfect paragraph in a text editor. Someone points to a card on the dispatch board. “Can I put it there?” That’s a good place to start the demonstration.",
  chapters: [
    {
      label: "The practice card",
      title: "Show exactly what changes",
      body: [
        "Choose a training area where drafts can be safely discarded. Check whether edits are shared as you type. Use invented details and an approved dictation tool already set up for the demonstration. Leave the actual delivery board alone.",
        {
          intro: "Click in the familiar comment box. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, say “The crates are at the front desk” and release. Wait for the text. If it lands in another field, stop and check where the cursor was. If it only works in a note, show the extra paste step openly."
        },
        "Announce a late change of plan. Replace “front” with “side” using the editor. Read the resulting sentence aloud. Show where the team would normally review and post it, then discard the practice draft."
      ]
    },
    {
      label: "Their turn",
      title: "Give away the keyboard",
      body: [
        "Tell a coworker that the parcel is in the lobby. Once they have a draft, tell them it’s moved to reception. Let them choose how to correct the location. Can they leave one accurate comment ready for review without making it public?",
        "If they needed your shortcut reminder, add it beside the practice card and try again. A successful turn on your machine still leaves their own setup to check."
      ]
    }
  ],
  cta: [
    "Move the parcel",
    "one more time.",
    "Give the next person a new destination. Watch whether they can find the comment field again from the board."
  ],
  related: [
    "A402",
    "A344"
  ]
};
