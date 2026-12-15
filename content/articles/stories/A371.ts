import type { StorySource } from "./types";

export const story371: StorySource = {
  id: "A371",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Usage limits",
  headline: [
    "Compare dictation prices",
    "when the units don’t match"
  ],
  summary: "Start with a month of your own usage. Record the duration of each session and the words the provider counts. Apply each plan’s billing rules to that same workload. Leave a cost unknown only when a missing rule could change the bill.",
  cover: {
    type: "mind-map",
    title: "What does the plan count?",
    topic: "Monthly cost",
    branches: [
      {
        label: "Minutes",
        detail: "Log each duration. Does each take round up?"
      },
      {
        label: "Words",
        detail: "Which transcript counts toward the limit?"
      },
      {
        label: "Credits",
        detail: "How many units does this particular mode spend?"
      },
      {
        label: "Subscription",
        detail: "Check the included allowance and the cost of going over it."
      }
    ]
  },
  lead: "A translator records 120 short notes in a month. Each lasts 30 seconds. On the desk there’s an hour of speech. On an invoice that rounds each note up to a full minute there are two.",
  chapters: [
    {
      label: "The invoice",
      title: "Price one fictional month",
      body: [
        "For this exercise the provider counts 6,000 words across those 120 notes. Use that observed total when comparing the following invented offers. You don’t need to estimate words from speaking speed.",
        "The minute plan costs $6 for 80 minutes, then $0.10 per additional minute. With exact timing, 120 half-minutes cost $6 in total. With each take rounded up, 120 billed minutes leave 40 over the allowance. Add $4 for a total of $10.",
        "The word plan costs $8 for 7,000 words. The price is $8 for 6,000 words or even 7,000. At 7,001 we’d need to know what happens above the limit. A third plan offers 100 credits for $5. Find the conversion for your mode before pricing the month. You need the overage rule only if you exceed 100 credits."
      ]
    },
    {
      label: "A different habit",
      title: "Put the same words in fewer notes",
      body: [
        "Imagine 60 one-minute notes with the same word total. Both minute rules now give 60 minutes. The $6 plan beats the $8 plan either way. The smaller number of recordings changed the comparison without saving a second of speech.",
        "For a real offer, check whether you can buy a single month and whether a limit stops service instead of adding a charge. An annual commitment and a monthly payment answer different questions. If you’re comparing a free beta too, check whether you could actually finish all 120 notes within its limits."
      ]
    }
  ],
  cta: [
    "Ask about",
    "one note.",
    "What would the provider count for a 30-second recording? If rounding could change your bill, keep both estimates until you can confirm the rule."
  ],
  related: [
    "A037",
    "A372"
  ]
};
