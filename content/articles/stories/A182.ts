import type { StorySource } from "./types";

export const story182: StorySource = {
  id: "A182",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Feedback",
  headline: [
    "Dictate specific feedback",
    "a colleague can act on"
  ],
  summary: "Name a moment you observed, describe what happened next and ask for one change the colleague can try. Check the tone yourself. Remove guesses about intent and use a private, approved channel.",
  cover: {
    type: "before-after",
    title: "A handoff after a review",
    before: {
      label: "An impression",
      text: "You’re always careless with handoffs.",
      highlight: "always careless"
    },
    after: {
      label: "A request",
      text: "Monday’s handoff linked the old mockup. I reviewed it for 20 minutes. Could you pin the approved version next time?",
      highlight: "pin the approved version"
    }
  },
  lead: "You spent twenty minutes leaving comments on a design the team had already replaced. The first sentence that comes to mind is about the designer. The useful evidence is still sitting in Monday’s handoff.",
  chapters: [
    {
      label: "The observation",
      title: "Reopen the link",
      body: [
        "Check the message and the version history. Was the approved file available when the handoff went out? If it arrived later, acknowledge that sequence. You might ask for an update when a new version goes live instead of asking the sender to predict the future."
      ]
    },
    {
      label: "The impact",
      title: "Speak for yourself",
      body: [
        "In a permitted private draft, dictate the event and your own experience in separate takes. “I reviewed the old file for twenty minutes” tells the recipient what happened. “Everyone was confused” would require evidence about everyone else.",
        "Keep confidential project details out of any unapproved voice service. Use a fictional example to practice the wording if necessary, then type the real feedback in the approved space."
      ]
    },
    {
      label: "The request",
      title: "Leave room for a correction",
      body: [
        "Read the draft aloud in private and listen for “always”, “obviously” and “again”. Check whether the time and filename are accurate. Then make the request small enough to try on the next handoff.",
        {
          label: "Private draft",
          template: "Monday’s handoff linked the earlier mockup. I spent 20 minutes reviewing it before I found the approved file. Could you pin the approved version in the next handoff? Did I miss an update somewhere?"
        }
      ]
    }
  ],
  cta: [
    "Open the",
    "next handoff.",
    "Imagine the link is pinned at the top. Would that have prevented the extra review? If the version changed later, ask for a change notice instead."
  ],
  related: [
    "A178",
    "A183"
  ]
};
