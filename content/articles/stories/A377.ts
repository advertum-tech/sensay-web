import type { StorySource } from "./types";

export const story377: StorySource = {
  id: "A377",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Desktop writing",
  headline: [
    "Choosing speech to text",
    "for desktop writing"
  ],
  summary: "On Windows 11, try Win + H for occasional online dictation. Choose Handy for on-device recognition or Sensay for a held shortcut with hosted recognition on Mac, Windows x64 or Linux.",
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
          "Hosted mode needs internet. Free during beta."
        ]
      }
    ]
  },
  lead: "You can love a program for answering mail and hate it for writing a report. A single wrong name costs little in a report you’ll revise tomorrow. It matters immediately in the first two words of a reply.",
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
          outro: " offers local recognition on Windows, macOS and Linux after you install a model. Allow time and disk space for that download. Try it first when audio needs to stay on the machine."
        },
        {
          intro: "For",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", check your machine first. The desktop builds cover macOS 13 or later, x64 Windows 10 and 11, and x86_64 or ARM64 Linux. In hosted mode you send audio over the network. Hold your recording key and release it when the sentence ends. Sensay is free during the private beta."
        }
      ]
    },
    {
      label: "The audition",
      title: "Reply without a recipient",
      body: [
        "Run the entire test once for each tool left on your list. Reset both windows between tools. In a fresh draft, say “Hi Kirin, I can collect the banners on May fifth.” Stop and wait for insertion. Count each change needed for the name and date. Switch to a document with a heading already in it and place the cursor underneath.",
        "Dictate “The banners arrived rolled up. Leave them flat overnight before hanging them.” Check for both sentences under the heading and an unchanged email. Record a paste from another window as a transfer, separately from any spelling repairs.",
        {
          label: "One run per tool",
          template: "Tool, version and operating system: \nMail app — edits / pastes / missing or misplaced text: \nDocument editor — edits / pastes / missing or misplaced text:"
        }
      ]
    },
    {
      label: "Your decision",
      title: "What breaks a tie?",
      body: [
        "Suppose two tools each need one spelling fix. One places both drafts correctly and the other needs a paste for every reply. If your day is mostly replies, take the first. If that first tool sends audio somewhere your workplace disallows, choose the permitted route even when it takes an extra step."
      ]
    }
  ],
  cta: [
    "Try your",
    "harder window.",
    "Repeat the failing half of the banner job in the app you use every day before you change your default."
  ],
  related: [
    "A094",
    "A112"
  ]
};
