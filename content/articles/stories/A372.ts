import type { StorySource } from "./types";

export const story372: StorySource = {
  id: "A372",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Beta software",
  headline: [
    "Before you rely on",
    "a free dictation beta"
  ],
  summary: "Before you rely on a free dictation beta or a limited-time offer, check access, limits, updates and your way out. Sensay, for example, is free for a limited time with no account. Keep a way to finish Friday’s issue if an offer like that changes.",
  cover: {
    type: "mind-map",
    title: "A free offer with an exit plan",
    topic: "Four questions",
    branches: [
      {
        label: "Access",
        detail: "Does it run on your machine? Is an account or a card required?"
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
          intro: "Whether an app calls itself a beta or just free for now, write down the same facts. Take Sensay. Its",
          link: "https://www.sensay.app/facts",
          label: "product facts",
          outro: " list the supported computers and explain that hosted recognition sends your recording over the network.",
        },
        {
          intro: "As of December 27, 2026, the",
          link: "https://www.sensay.app/",
          label: "Sensay home page",
          outro: " says the app is free for a limited time and needs no account. It gives no end date or later price. Put both on your list as unknown.",
        },
        "If a beta you’re considering has a weekly allowance, test it against your busiest day. Suppose it stops at 5,000 words. At 4,500, a fresh 700-word take would put you 200 words past it.",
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
      title: "Finish one issue without the app",
      body: [
        "Draft a short introduction in your usual editor. Finish any pending dictation. Transfer any missing words from history into the document. Save it, then close the document and the dictation app. Reopen the document, check the last sentence against what you said and revise it with the keyboard. Test this with harmless copy before relying on it for work.",
        {
          intro: "If you can’t confirm that the app will still be available and free on Friday, choose a",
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
