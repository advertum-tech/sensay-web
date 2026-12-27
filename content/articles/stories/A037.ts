import type { StorySource } from "./types";

export const freePlans: StorySource = {
  id: "A037",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Free dictation software",
  headline: ["Free dictation software", "after the trial ends"],
  summary: "For free dictation after a trial, start with Win + H, Mac Dictation or a local model in Handy. None of them rewrites your text with AI unless you set that up. Wispr Flow Free edits by default but drops back to a weekly allowance after the trial. Sensay is free for a limited time and needs no account. Conditions checked December 19, 2026, and Sensay’s on December 27.",
  cover: {
    type: "comparison",
    title: "What can you use in week six?",
    criterion: "Option",
    options: [{ label: "Free speech recognition" }, { label: "AI editing and limits after a trial" }],
    rows: [
      {
        label: "Win + H on Windows",
        values: [
          "Online recognition. Needs internet. Italian (Italy) is on the language list.",
          "No AI rewrite. No trial to run out.",
        ],
      },
      {
        label: "Mac Dictation",
        values: [
          "Built into macOS. Choose the language in Keyboard settings.",
          "No AI rewrite. Adds punctuation in supported languages. No trial.",
        ],
      },
      {
        label: "Handy 0.10.3",
        values: [
          "Free, open source. Models run on your computer. Parakeet V3 covers Italian.",
          "AI editing only if you add a provider and an API key. No trial.",
        ],
      },
      {
        label: "Wispr Flow Free",
        values: [
          "Mac and Windows, 100+ languages. Limited weekly dictation.",
          "Light cleanup when no level is set. After the trial, Flow slows, then blocks until the weekly reset.",
        ],
      },
      {
        label: "Sensay",
        values: [
          "Mac, Windows and Linux. Hosted recognition over the network. No account or card.",
          "No AI rewrite. Free for a limited time, so recheck the offer before week six.",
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
        "Separate two things in week six. Recognition turns your voice into words. AI editing then changes those words: it removes fillers, fixes grammar or rewords. Some free options give you only the first. Wispr Flow gives you both, within a weekly allowance.",
        "We checked publisher documentation and plan pages on December 19, 2026, and Sensay’s terms on December 27. We didn’t run these apps before or after a trial. A weekly allowance can matter more than the length of a trial. Look at the week with the longest program.",
      ],
    },
    {
      label: "The busy week",
      title: "Count the takes you throw away",
      body: [
        { intro: "While a Flow Pro trial is active, there’s no weekly limit. Once it ends, check the", link: "https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment", label: "Flow Free allowance", outro: " in the desktop app. Wispr’s plan page doesn’t give a fixed Free number: your current limit and words remaining appear in the app. Count each take once, even if you also dictate on a phone." },
        "Say the printed booklet needs 800 words. You dictate it twice and add a 500-word introduction for a guest performer. That’s 2,100 dictated words in one week, even if you delete the first take.",
        "If the desktop counter shows 2,000 words left, the draft goes 100 words past that mark. With 3,000 left, you have 900 to spare. These are sample budgets for a single week. Check when your own counter resets.",
        { intro: "What if you run out before Friday? Check", link: "https://docs.wisprflow.ai/articles/3715544288-weekly-word-limit-not-resetting-troubleshooting-guide", label: "Flow’s reset guide", outro: ". Dictation slows down as you approach the limit. Once you’re blocked, the block stays until the reset, even after restarting the app. Keep a second way to finish the booklet before the reset." },
        { intro: "Flow’s", link: "https://docs.wisprflow.ai/articles/4283510616-Auto-Cleanup%3A-control-how-much-Flow-edits-your-dictation", label: "Auto Cleanup", outro: " uses Light when no level is set: it removes filler words and fixes grammar. If you want the program notes exactly as spoken, set it to None, which pastes the raw transcript." },
      ],
    },
    {
      label: "Microsoft Word",
      title: "Can you dictate in Word for free?",
      body: [
        "Open a document you can already edit. Use this same paragraph for each test. “The doors open at six. The quartet starts at seven.” Keep the cursor below the concert title and stop each microphone before trying the next one.",
        {
          intro: "In Word,",
          link: "https://support.microsoft.com/en-gb/word/dictate-your-documents-in-word",
          label: "Dictate",
          outro: " is only available to Microsoft 365 subscribers. If you have it, choose Home → Dictate, speak and stop with the mic control. Check how Word wrote both times."
        },
        {
          intro: "Without that subscription, try",
          link: "https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f",
          label: "Win + H",
          outro: " on a Windows 10 or 11 PC. It needs an internet connection, a working microphone and the cursor in a text box. Wait for “Listening…” before you speak."
        },
        {
          intro: "On a Mac, use the",
          storyId: "A004",
          label: "Mac Dictation shortcut",
          outro: ". These controls belong to the computer. You still need editing access to the document."
        },
        "For a third pass, use Handy with a downloaded model. Return to the paragraph, press the shortcut, speak and press it again. Check whether both sentences landed in Word. If only a manual paste works, decide whether that extra step matters over six booklets.",
        {
          intro: "If the button or shortcut depends on the version you have, follow the",
          storyId: "A022",
          label: "Word instructions for your edition",
          outro: "."
        }
      ]
    },
    {
      label: "In Italian",
      title: "Does a free option write “lunedì”?",
      body: [
        "Suppose the guest performer is from Milan and the booklet includes a short Italian note. Use the same line with each free option on your PC.",
        { quote: "Ci vediamo lunedì alle tre." },
        {
          intro: "On Windows, open Start → Settings → Time & language → Language & region and add Italian. Microsoft’s",
          link: "https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f",
          label: "voice typing page",
          outro: " lists Italian (Italy). To dictate in it, switch the input language: select the language switcher in the corner of the taskbar, or press Windows key + Spacebar. Then press Win + H."
        },
        {
          intro: "On a Mac, open System Settings → Keyboard → Dictation. Click Edit next to Languages and select Italian. With more than one language set up, you can",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "switch languages",
          outro: " by clicking the language next to the cursor."
        },
        {
          intro: "In Handy, choose",
          link: "https://handy.computer/docs/models",
          label: "Parakeet V3",
          outro: ", which lists Italian among 25 languages. It detects the language automatically, so there’s no language setting to change. It writes numbers as words, so expect “tre”, not “3”."
        },
        "Check three things in the result: “lunedì” ends in ì with the accent, “tre” is there, and the sentence ends with a full stop. A missing accent is a small fix in one line. Across six booklets of Italian names and titles, count how often you’d make it.",
        "We checked these steps in publisher documentation only. We didn’t dictate the line in any of these apps, during or after a trial. Sensay’s home page says it supports 50+ languages but doesn’t name Italian among its examples, so run the Italian line before you rely on it."
      ]
    },
    {
      label: "Install and first text",
      title: "What if the built-in option isn’t enough?",
      body: [
        { intro: "For six weeks of drafting without a recurring bill, consider", link: "https://github.com/cjpais/Handy", label: "Handy", outro: ". It’s free and open source. Make sure your computer can run a speech model for the language you need." },
        { intro: "Get it from", link: "https://handy.computer/download", label: "Handy’s download page", outro: ". Version 0.10.3 has builds for Mac on Apple silicon and Intel, Windows on x64 and ARM, and Linux on x64 and ARM." },
        { intro: "If you aren’t sure which file fits your computer, use the", storyId: "A038", label: "package guide for Mac, Windows and Linux", outro: "." },
        { intro: "On first launch, Handy asks you to pick a model to download. Then click into the document and press the shortcut. The", link: "https://handy.computer/docs", label: "getting started guide", outro: " lists Option + Space, a Mac key. On Windows or Linux, open Handy’s settings, check the Transcribe shortcut and click it to set your own key combination. Speak, press the shortcut again, and the text is pasted at the cursor." },
        { intro: "Handy doesn’t rewrite your words unless you turn on", link: "https://handy.computer/docs/post-processing", label: "post-processing", outro: " and add a provider, an API key, a model and a prompt. Transcribe a few names from the program first. If you spend the evening correcting them, you have a reason to keep looking." },
        { intro: "If you want to try holding a shortcut to dictate into your editor,", link: "https://www.sensay.app/download", label: "Sensay", outro: " is a direct download with no account to create and no card to enter. It runs on macOS 13 or later, Windows 10 and 11 on x64, and Linux. Pick your package with the same guide." },
        "After installing Sensay, allow microphone access and the permissions needed for insertion. Click below the concert title, hold the recording shortcut, say “The doors open at six” and release. The text appears at the cursor without an AI rewrite.",
        {
          intro: "The",
          link: "https://www.sensay.app/",
          label: "Sensay home page",
          outro: " says the app is free for a limited time and gives no end date. Hosted recognition means the recording goes to a speech service over the network. Keep another option ready for the remaining booklets in case the offer ends before your sixth Friday.",
        },
      ],
    },
  ],
  cta: ["Plan for", "week six.", "Write down the tool you can still use without paying on the last Friday. Check the busiest week’s workload against any limit."],
  related: ["A038", "A034"],
};
