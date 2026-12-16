import type { StorySource } from "./types";

export const story372: StorySource = {
  id: "A372",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Beta software",
  headline: [
    "Before you rely on",
    "a free dictation beta"
  ],
  summary: "Sensay is free without a card during private beta. Free, Pro and Max list different weekly allowances. Check the plan on your account and keep a way to finish Friday’s issue if the offer changes.",
  cover: {
    type: "mind-map",
    title: "A beta trial with an exit plan",
    topic: "Four questions",
    branches: [
      {
        label: "Access",
        detail: "Can you join on your machine? Is a card required?"
      },
      {
        label: "Limits",
        detail: "What happens after your busiest day’s usage?"
      },
      {
        label: "Updates",
        detail: "Who will approve the next installer?"
      },
      {
        label: "Exit",
        detail: "Can you keep the drafts you need outside the app?"
      }
    ]
  },
  lead: "The newsletter goes out every Friday. The day you’d miss dictation most is the day an unexpected installer needs approval from someone who’s already left for the weekend.",
  chapters: [
    {
      label: "The offer",
      title: "Record exactly what you know",
      body: [
        {
          intro: "As of December 16, 2026, the",
          link: "https://www.sensay.app/facts",
          label: "Sensay product facts",
          outro: " say that private beta access is free without a payment card. The offer gives no post-beta price or end date.",
        },
        {
          intro: "The",
          link: "https://www.sensay.app/#start-for-free",
          label: "plan comparison",
          outro: " lists 7,000 words per week for Free, 30,000 for Pro and no weekly cap for Max. These are published allowances. Confirm which one applies to your account. At 6,500 words on Free, a fresh 700-word take would take your total 200 words past the listed allowance.",
        },
        {
          intro: "Check your operating system and processor against the",
          link: "https://www.sensay.app/download",
          label: "download options",
          outro: ". On a managed computer, confirm how new builds would be approved. Ask about current limits, notice of changes and update requirements if these affect your deadline. Write “unknown” for anything you can’t verify.",
        },
      ]
    },
    {
      label: "The rehearsal",
      title: "Finish one issue without the beta",
      body: [
        "Draft a short introduction in your usual editor. Finish any pending dictation. Transfer any missing words from history into the document. Save it, then close the document and the dictation app. Reopen the document, check the last sentence against what you said and revise it with the keyboard. Test this with harmless copy before relying on it for work.",
        {
          intro: "If you can’t confirm enough words for Friday, choose a",
          storyId: "A037",
          label: "free fallback for the next issue",
          outro: ". Write the last paragraph with it while you still have time to switch.",
        }
      ]
    }
  ],
  cta: [
    "Pick a",
    "Friday fallback.",
    "Write the opening sentence with that fallback. If you can find and edit it after reopening the document, the next issue has a way forward."
  ],
  related: [
    "A371",
    "A416"
  ]
};
