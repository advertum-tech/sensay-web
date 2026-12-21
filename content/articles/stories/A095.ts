import type { StorySource } from "./types";

export const story095: StorySource = {
  id: "A095",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-21T15:11:51Z",
  topic: "Windows budget",
  headline: [
    "Free dictation on Windows",
    "after the trial"
  ],
  summary: "Windows 11 and Windows 10 both include free online dictation: click a text box and press Win + H. Windows 10 uses different Settings paths, so follow the Windows 10 steps on that PC. For offline use, install Handy and download a model first. Sensay runs on Windows 10 or 11 on x64 and is free during its private beta.",
  cover: {
    type: "comparison",
    title: "Can you finish a 2,400-word week?",
    criterion: "Option",
    options: [
      {
        label: "Before Monday"
      },
      {
        label: "What could interrupt Friday"
      }
    ],
    rows: [
      { label: "Win + H", values: ["Use online dictation built into Windows 11 or 10. No separate app.", "No internet at the desk."] },
      {
        label: "Handy",
        values: ["Install the app and download a local model for free.", "A missing model or a PC that can’t run it."],
      },
      {
        label: "Flow Free",
        values: ["Compare 2,400 words with your current allowance.", "A second take can push you over the weekly limit."],
      },
      {
        label: "Sensay beta",
        values: [
          "Install on Windows 10 or 11 on x64. Free lists 7,000 words a week, so 2,400 leaves 4,600 for retries.",
          "Hosted mode needs internet. Every plan is free in beta, and prices come at launch.",
        ],
      },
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
        "Suppose your meter shows a slowdown at 2,000 words and a hard stop at 2,500. You can finish those 2,400 words, including 400 at the slower speed, with 100 left for retries. If 2,000 were the hard stop instead, you’d need another way to write 400 words. These numbers illustrate the difference. Use your own thresholds.",
        {
          intro: "Sensay Free is a separate case. As of December 21, 2026,",
          link: "https://www.sensay.app/#start-for-free",
          label: "the Sensay plan list",
          outro: " shows 7,000 words a week on Free. Your 2,400 words leave 4,600 for retries. The same list says every plan is free during the private beta and prices will be announced at launch, so don’t count on this limit for later weeks. The page doesn’t say how retries are counted. Check the counter in the app after your first redo."
        }
      ]
    },
    {
      label: "Windows options",
      title: "What can you use if the meter runs out?",
      body: [
        {
          intro: "For",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: ", click a text box and press Win + H. It uses an online service. You don’t need a separate dictation app account. If network access is unreliable, this is a poor fallback."
        },
        { intro: "On Windows 10, click in an empty Notepad file and press Win + H. Microsoft says this opens the dictation toolbar, and saying “Stop dictation” ends it. The Settings paths differ from Windows 11. If the toolbar doesn’t open or no text arrives, use", storyId: "A007", label: "the Windows 10 dictation setup", outro: " to check online speech recognition and your microphone." },
        {
          intro: "",
          link: "https://github.com/cjpais/Handy",
          label: "Handy",
          outro: " is free and open source. Install it and download a local model while connected. Basic local transcription needs no hosted transcription account. Make sure your computer can run the model comfortably before you rely on it."
        },
        {
          intro: "A separate option while the beta lasts is",
          link: "https://www.sensay.app/facts",
          label: "Sensay for Windows 10 or 11 on x64",
          outro: ". As of December 16, 2026, the private beta is free without a payment card. Hold your shortcut while speaking and release it over the draft. Recheck the terms before making it your long-term fallback.",
        }
      ]
    },
    {
      label: "A cheap test",
      title: "Move from a reply to the stock report",
      body: [
        {
          intro: "To try Sensay on Windows 10 or 11, open Settings → System → About and check that System type says x64-based processor. On",
          link: "https://www.sensay.app/download",
          label: "the Downloads page",
          outro: ", choose the Windows app (.exe, x64), run it and finish the setup. Open an empty Notepad file and click inside it. Hold Sensay’s recording shortcut, say “Two cartons arrived.” and release. Sensay’s public pages don’t name a default shortcut, so look it up in the app before you start. The sentence should appear at the cursor."
        },
        {
          intro: "If nothing appears, check microphone access. Microsoft’s",
          link: "https://support.microsoft.com/en-us/windows/turn-on-app-permissions-for-your-microphone-in-windows-94991183-f69d-b4cf-4679-c98ca45f577a",
          label: "microphone permissions page",
          outro: " lists Start → Settings → Privacy → Microphone on Windows 10 and Start → Settings → Privacy & security → Microphone on Windows 11. Turn on the setting that lets desktop apps access your microphone, then repeat the sentence."
        },
        "Next, dictate “Two cartons arrived.” into a customer reply. Stop, click the report and dictate “One carton was dented.” Check that the reply contains only the first sentence. If the report requires manual pasting, include that work in your decision.",
        "On a managed PC where installation is restricted, keep Win + H if online speech is allowed. If Friday’s report has to work offline, finish a paragraph with Handy while disconnected before you count on it."
      ]
    }
  ],
  cta: [
    "Budget for",
    "one more take.",
    "Add a second attempt at the longest paragraph. Check whether the free allowance would still get you through Friday."
  ],
  related: [
    "A040",
    "A077"
  ]
};
