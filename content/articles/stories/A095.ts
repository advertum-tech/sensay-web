import type { StorySource } from "./types";

export const story095: StorySource = {
  id: "A095",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Windows budget",
  headline: [
    "Free dictation on Windows",
    "after the trial"
  ],
  summary: "On Windows 11, use Win + H for occasional online dictation or Handy with a local model for offline work. Wispr Flow Free is another option if your account’s weekly allowance covers your busiest days.",
  cover: {
    type: "comparison",
    title: "A five-day writing budget",
    criterion: "Check",
    options: [
      {
        label: "Win + H or Handy"
      },
      {
        label: "Wispr Flow Free"
      }
    ],
    rows: [
      {
        label: "Start",
        values: [
          "Windows setting or local model download.",
          "Sign in and check the Free plan."
        ]
      },
      {
        label: "Week",
        values: [
          "No word pack to buy for either route.",
          "Check 2,400 words against slowdown and stop thresholds."
        ]
      },
      {
        label: "Two windows",
        values: [
          "Check the cursor in each app.",
          "Check both fields while still under the limit."
        ]
      }
    ]
  },
  lead: "A quiet Monday is a poor time to judge a free plan. Suppose you answer customer questions all week and write one long stock report on Friday.",
  chapters: [
    {
      label: "The arithmetic",
      title: "Include Friday before you choose",
      body: [
        "Eight replies a day at 45 words each over five days make 1,800 words. Add a 600-word report and you have 2,400. Count repeated takes too if the provider includes them. Use the app’s meter to check how closely your estimate tracks actual usage.",
        {
          intro: "As of December 15, 2026,",
          link: "https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment",
          label: "Flow’s weekly allowance",
          outro: " can vary by account and platform. Sign in, check your plan and look for the usage indicator. A trial with unlimited use tells you little about the free week that follows. "
        },
        {
          intro: "A warning or slower transcription can come before",
          link: "https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included",
          label: "Flow stops new dictation"
        },
        "For this calculation, dictate the 600-word report in three 200-word takes. Flow checks the limit at the start of a new take. A take already in progress can finish.",
        "Suppose your meter shows a slowdown at 2,000 words and a hard stop at 2,500. You can finish those 2,400 words, including 400 at the slower speed, with 100 left for retries. If 2,000 were the hard stop instead, you’d need another way to write 400 words. These numbers illustrate the difference. Use your own thresholds."
      ]
    },
    {
      label: "Two alternatives",
      title: "Choose what can run every Friday",
      body: [
        {
          intro: "For",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: ", click a text box and press Win + H. It uses an online service. You don’t need a separate dictation app account. If network access is unreliable, this is a poor fallback."
        },
        {
          intro: "",
          link: "https://github.com/cjpais/Handy",
          label: "Handy",
          outro: " is free and open source. Install it and download a local model while connected. Basic local transcription needs no hosted transcription account. Make sure your computer can run the model comfortably before you rely on it."
        }
      ]
    },
    {
      label: "A cheap test",
      title: "Move from a reply to the stock report",
      body: [
        "Dictate “Two cartons arrived.” Stop, click the report and dictate “One carton was dented.” Check that the reply contains only the first sentence. If the report requires manual pasting, include that work in your decision.",
        "If both free options fit, keep Win + H for a managed PC where installation is restricted or Handy if Friday’s report has to work offline."
      ]
    }
  ],
  cta: [
    "Budget for",
    "one more take.",
    "Add a second attempt at the longest paragraph. Check whether the free allowance would still get you through Friday."
  ],
  related: [
    "A007",
    "A077"
  ]
};
