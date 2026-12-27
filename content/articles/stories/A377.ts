import type { StorySource } from "./types";

export const story377: StorySource = {
  id: "A377",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Desktop writing",
  headline: [
    "Choosing speech to text",
    "for desktop writing"
  ],
  summary: "On Windows 11, try Win + H for occasional online dictation. Choose Handy for on-device recognition or Sensay for a held shortcut with hosted recognition on Mac, Windows x64 or Linux. If you also write prompts in a code editor, score the exact identifier separately from the ordinary words: a tool that needs a hand-pasted name can still be the best one for mail.",
  cover: {
    type: "comparison",
    title: "Three ways to write a reply",
    criterion: "Tool",
    options: [
      {
        label: "How to start"
      },
      {
        label: "What to check"
      }
    ],
    rows: [
      {
        label: "Win + H",
        values: [
          "Built into Windows 11. Press Win + H.",
          "Needs internet."
        ]
      },
      {
        label: "Handy",
        values: [
          "Free on Mac, Windows and Linux. Use its shortcut.",
          "Local model needs disk space and processing power."
        ]
      },
      {
        label: "Sensay",
        values: [
          "Mac, Windows x64 and Linux. Hold to speak, release to insert.",
          "Hosted mode needs internet. Free for a limited time."
        ]
      }
    ]
  },
  lead: "You can love a program for answering mail and hate it for writing a report. A single wrong name costs little in a report you’ll revise tomorrow. It matters immediately in the first two words of a reply, and in a code editor’s chat, where loadDailyRain and “load daily rain” are not the same thing.",
  chapters: [
    {
      label: "Shortlist",
      title: "Remove the tools you can’t use",
      body: [
        {
          intro: "With",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: ", put the cursor in a text box and press Win + H. It’s a useful baseline on Windows 11, especially on a computer where you can’t install an app."
        },
        {
          intro: "",
          link: "https://github.com/cjpais/Handy",
          label: "Handy",
          outro: " offers local recognition on Windows, macOS and Linux after you install a model. Allow time and disk space for that download. Try it first when audio needs to stay on the machine. For Ubuntu, its README says to download a release and install the .deb with APT. It doesn’t name ARM64, so on an ARM64 laptop check the file names on the releases page before you count on it."
        },
        {
          intro: "For",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", check your machine first. The desktop builds cover macOS 13 or later, x64 Windows 10 and 11, and x86_64 or ARM64 Linux. In hosted mode you send audio over the network. Hold your recording key and release it when the sentence ends. Sensay is free for a limited time and needs no account."
        },
        {
          intro: "Here’s how that check picks a file. Suppose your laptop runs Ubuntu. Open a terminal and run uname -m. If it prints aarch64, your processor is ARM64. On the",
          link: "https://www.sensay.app/download",
          label: "Sensay Downloads page",
          outro: ", choose the Debian or Ubuntu package format and the ARM64 processor. If it prints x86_64, choose x86_64 instead. Any other result means none of Sensay’s Linux files fits that machine."
        },
        {
          intro: "To install that package and dictate a first line into an editor, follow",
          storyId: "A009",
          label: "setting up voice dictation on Ubuntu",
          outro: "."
        }
      ]
    },
    {
      label: "The audition",
      title: "Reply without a recipient",
      body: [
        "Run the entire test once for each tool left on your list. Reset all windows between tools. In a fresh draft, say “Hi Kirin, I can collect the banners on May fifth.” Stop and wait for insertion. Count each change needed for the name and date. Switch to a document with a heading already in it and place the cursor underneath.",
        "Dictate “The banners arrived rolled up. Leave them flat overnight before hanging them.” Check for both sentences under the heading and an unchanged email. Record a paste from another window as a transfer, separately from any spelling repairs.",
        "If you write code, add a third window in the same run. Open a disposable project in Cursor with one file that defines a function named loadDailyRain, click in the empty chat input and say “Explain where loadDailyRain gets its first date. Name 3 places. Don’t change any file.” Don’t send it. Check four things separately: loadDailyRain arrived as one word with both capitals, the 3 is there as a digit or as “three,” “Don’t” survived, and the text is in the chat input rather than in the open file.",
        "Score the identifier on its own line. “Load daily rain” with spaces is a wrong name even if every other word is right. If you replaced it by copying loadDailyRain from the file, count that as a hand paste, not as a spelling fix.",
        {
          label: "One run per tool",
          template: "Tool, version and operating system: \nMail app — edits / pastes / missing or misplaced text: \nDocument editor — edits / pastes / missing or misplaced text: \nCursor chat — loadDailyRain exact (yes / pasted by hand / spelled out): \nCursor chat — 3 present / “Don’t” present / text in chat, file unchanged:"
        },
        {
          intro: "For the full Cursor routine, including how to check what the chat mode is allowed to do, see",
          storyId: "A025",
          label: "voice typing in Cursor without sending the prompt",
          outro: ". Saying “Don’t change any file” is a check of the words, not a permission setting."
        }
      ]
    },
    {
      label: "Your decision",
      title: "What breaks a tie?",
      body: [
        "Read the sheet twice, once for each kind of writing.",
        "For everyday mail, use the mail and document lines. Suppose two tools each need one spelling fix. One places both drafts correctly and the other needs a paste for every reply. If your day is mostly replies, take the first. If that first tool sends audio somewhere your workplace disallows, choose the permitted route even when it takes an extra step.",
        "For technical requests, use the two Cursor lines. A tool that got every ordinary word right but split loadDailyRain into three words still needs a hand paste for each prompt. That’s fine if you name one function a day. It adds up if every request mentions two or three identifiers.",
        {
          intro: "Each tool offers a different way to get the exact name. In Windows voice typing, say “start spelling” and spell it letter by letter, saying “uppercase” before the D and the R, as described in",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Microsoft’s command list",
          outro: "."
        },
        {
          intro: "Handy has",
          link: "https://handy.computer/docs/advanced",
          label: "Custom Words",
          outro: " that correct similar-sounding words to match your list. Its own example turns “astro js” into “Astro.js.” Add loadDailyRain, repeat only the Cursor line and check that ordinary words such as “load” and “rain” in other sentences weren’t changed too. The Word Correction Threshold in Debug settings controls how aggressive the corrections are."
        },
        "With Sensay, copy the identifier from the file and paste it over the spoken words, as in the Cursor routine above. Count those pastes on the sheet. Then you can see whether you’d use one tool for mail and another for code, or accept the pastes and keep one shortcut."
      ]
    }
  ],
  cta: [
    "Try your",
    "harder window.",
    "Repeat the failing part of the run, the banner reply or the loadDailyRain prompt, in the app you use every day before you change your default."
  ],
  related: [
    "A094",
    "A112"
  ]
};
