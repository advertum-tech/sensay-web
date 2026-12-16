import type { StorySource } from "./types";

export const freePlans: StorySource = {
  id: "A037",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Free dictation software",
  headline: ["Free dictation software", "after the trial ends"],
  summary: "For free dictation after a trial, start with Win + H, Mac Dictation or a local model in Handy. Wispr Flow Free has a weekly allowance. Sensay is free during private beta.",
  cover: {
    type: "comparison",
    title: "What can you use in week six?",
    criterion: "Option",
    options: [{ label: "Cost" }, { label: "After a trial" }],
    rows: [
      {
        label: "Win + H or Mac Dictation",
        values: [
          "Included with the OS. No card.",
          "No app trial. Win + H needs internet.",
        ],
      },
      {
        label: "Handy",
        values: [
          "Free local model. No card.",
          "Keep using the downloaded model.",
        ],
      },
      {
        label: "Flow Free",
        values: [
          "Check billing before starting Pro.",
          "Back to a weekly word allowance.",
        ],
      },
      {
        label: "Sensay",
        values: [
          "Free in beta. No card.",
          "Recheck the terms when beta ends.",
        ],
      },
    ],
  },
  lead: "You’ve promised to write the program notes for six Friday concerts. The first booklet is due tomorrow. The question worth asking about a free dictation app is whether you can finish the sixth booklet with it.",
  chapters: [
    {
      label: "The calendar",
      title: "Circle the sixth Friday",
      body: [
        "Imagine an offer for a seven-day trial. You start on Thursday and finish the first booklet on Friday. The trial will be over before the second concert. A successful first draft tells you very little about the other five.",
        "Check the plan and billing screen before accepting an offer. Write down when the trial ends, whether a charge is scheduled and how to cancel if required. Find out which features you’ll keep without paying. If you can’t establish that, leave the trial out of your six-week plan.",
        "We checked the offers on December 16, 2026. A weekly allowance can matter more than the length of a trial. Look at the week with the longest program.",
      ],
    },
    {
      label: "The busy week",
      title: "Count the takes you throw away",
      body: [
        { intro: "Once the Pro trial ends, check the", link: "https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment", label: "Flow Free allowance", outro: " in the desktop app. On Mac or Windows, open Settings and look for the plan and usage meter. Count each take once, even if you also dictate on a phone." },
        "Say the printed booklet needs 800 words. You dictate it twice and add a 500-word introduction for a guest performer. That’s 2,100 dictated words in one week, even if you delete the first take.",
        "If the desktop counter shows 2,000 words left, the draft goes 100 words past that mark. With 3,000 left, you have 900 to spare. These are sample budgets for a single week. Check when your own counter resets.",
        { intro: "What if you run out before Friday? Check", link: "https://docs.wisprflow.ai/articles/3715544288-weekly-word-limit-not-resetting-troubleshooting-guide", label: "Flow’s reset guide", outro: ". Dictation can slow down as you approach the limit. Once new recordings are blocked, restarting the app won’t restore the allowance. Keep a second way to finish the booklet before the reset." },
      ],
    },
    {
      label: "Microsoft Word",
      title: "Can you dictate in Word for free?",
      body: [
        "Open a document you can already edit. Use this same paragraph for each test. “The doors open at six. The quartet starts at seven.” Keep the cursor below the concert title and stop each microphone before trying the next one.",
        {
          intro: "In the desktop app,",
          link: "https://support.microsoft.com/en-gb/word/dictate-your-documents-in-word",
          label: "Word Dictate",
          outro: " requires an eligible Microsoft 365 subscription. If you have it, choose Home → Dictate, speak and stop with the mic control. Check how Word wrote both times."
        },
        {
          intro: "Without that subscription, try Win + H on a connected Windows 10 or 11 PC, or the",
          storyId: "A004",
          label: "Mac Dictation shortcut",
          outro: ". These controls belong to the computer. You still need editing access to the document."
        },
        "For a third pass, download a suitable speech model in Handy. Return to the paragraph, hold the configured shortcut, speak and release. Check whether both sentences landed in Word. If only a manual paste works, decide whether that extra step matters over six booklets.",
        {
          intro: "If the button or shortcut depends on the version you have, follow the",
          storyId: "A022",
          label: "Word instructions for your edition",
          outro: "."
        }
      ]
    },
    {
      label: "Two other choices",
      title: "What if the allowance is too small?",
      body: [
        { intro: "For six weeks of drafting without a recurring bill, consider", link: "https://handy.computer/", label: "Handy", outro: ". It’s free and open source. Make sure your computer can run a speech model for the language you need." },
        { intro: "Allow time and disk space to", link: "https://handy.computer/docs", label: "download the model", outro: ". Transcribe a few names from the program locally. If you spend the evening correcting them, you have a reason to keep looking." },
        { intro: "If you want to try holding a shortcut to dictate into your editor,", link: "https://www.sensay.app/facts", label: "Sensay is free during its private beta", outro: " and requires no card. You can try it for Friday’s introduction. Keep another option for the remaining booklets unless the terms cover your full run." },
        {
          intro: "The",
          link: "https://www.sensay.app/#start-for-free",
          label: "Sensay plan list",
          outro: " shows 7,000 words per week on Free, 30,000 on Pro and no weekly cap on Max. Verify your plan before counting on those limits for concert season.",
        },
      ],
    },
  ],
  cta: ["Plan for", "week six.", "Write down the tool you can still use without paying on the last Friday. Check the busiest week’s workload against any limit."],
  related: ["A038", "A034"],
};
