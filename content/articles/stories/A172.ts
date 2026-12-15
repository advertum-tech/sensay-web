import type { StorySource } from "./types";

export const story172: StorySource = {
  id: "A172",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Requests",
  headline: [
    "Turn a rough dictation",
    "into a clear message"
  ],
  summary: "Decide what reply would let you move forward. Put that question near the beginning, give the reader the facts needed to answer and remove any accusation the facts don’t support. Read the result from the recipient’s side.",
  cover: {
    type: "before-after",
    title: "A customer edits a pickup request",
    before: {
      label: "Spoken",
      text: "You moved pickup again, I thought it was today, can I come at four tomorrow, I saw two times."
    },
    after: {
      label: "Same-day exchange",
      text: "Could I collect the frame tomorrow at 4 p.m.? I saw different times on two slips and want to confirm before I travel.",
      highlight: "Could I collect the frame tomorrow at 4 p.m.?"
    }
  },
  lead: "The two times are printed on two different slips. One might be a drop-off time. Before you send the first thing you said into the microphone, decide how much of the story the shop needs.",
  chapters: [
    {
      label: "The reply",
      title: "Work backward from a useful answer",
      body: [
        "In a draft, write the answer you hope to receive. “Yes, we can have your frame ready at four.” Delete that imaginary reply once you’ve found your question. Move the question to the first line and type the time clearly.",
        "Add the frame reference from the receipt if the shop handles several orders. State what you saw. “I saw different times on two slips” gives the clerk something to check. “You moved pickup again” assigns blame without establishing what happened."
      ]
    },
    {
      label: "The clock",
      title: "Give tomorrow an expiry date",
      body: [
        "The short version above works in a same-day exchange. If this email may sit unread overnight, replace “tomorrow” with the actual calendar date before sending. If you have no preferred time, ask which time is confirmed instead of proposing four.",
        "Read the message without the original dictation beside it. A useful answer should settle the trip, even if it’s “No, please come at five.”"
      ]
    }
  ],
  cta: [
    "Test the",
    "reply.",
    "For the proposed time, imagine the shop replies “Yes.” For the open question, try “At five.” If the day, time or item is still unclear, clarify your request."
  ],
  related: [
    "A028",
    "A175"
  ]
};
