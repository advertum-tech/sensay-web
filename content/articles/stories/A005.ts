import type { StorySource } from "./types";

export const story005: StorySource = {
  id: "A005",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Intel Mac compatibility",
  headline: [
    "Dictation apps",
    "for an older Intel Mac"
  ],
  summary: "Check the Intel processor and macOS version in About This Mac. You need a download that supports Intel and your installed OS. Sensay 0.3.1 offers an Intel DMG for macOS 13 or later. An Intel build alone doesn’t make an older system eligible.",
  cover: {
    type: "decision-tree",
    title: "Can this Intel Mac use Sensay 0.3.1?",
    question: "Does About This Mac show an Intel processor and macOS 13 or later?",
    yes: {
      label: "Intel DMG",
      detail: "Look for Intel or x64 on the official Sensay page. Check installation approval and the publisher."
    },
    no: {
      label: "Check what’s missing",
      detail: "Below macOS 13, skip this release. For Apple silicon, check the separate build and OS minimum."
    }
  },
  lead: "Three tabs offer an Intel download. None of the buttons tells you whether the dictation app will open on the Mac that still runs the studio’s old scanner.",
  chapters: [
    {
      label: "The inventory",
      title: "Write down the two lines together",
      body: [
        {
          intro: "Open the Apple menu and choose About This Mac. Read",
          link: "https://support.apple.com/en-us/116943",
          label: "Apple’s guide to Chip and Processor",
          outro: " if you’re unsure which line matters. Suppose you see Intel Core i5 and macOS 12. Keep that pair in front of you."
        }
      ]
    },
    {
      label: "The shortlist",
      title: "Try to disqualify each download",
      body: [
        {
          intro: "On the",
          link: "https://www.sensay.app/download",
          label: "Sensay download page",
          outro: " checked December 14, 2026, the Intel package fits the processor. The minimum system version rules out macOS 12. Don’t install an unverified older copy to get around that requirement."
        },
        {
          intro: "The",
          link: "https://handy.computer/download",
          label: "Handy download list",
          outro: " also has an Intel DMG. Before treating it as an option, confirm the minimum OS for that exact release with the developer. If it’s unclear, mark the entry unconfirmed. The word “Intel” can’t resolve the second question."
        },
        "For a machine that has to stay on its current OS, check the built-in Dictation options in Keyboard preferences or settings. Try a short, harmless line in a note if that feature is available."
      ]
    },
    {
      label: "A different result",
      title: "Change only the OS line",
      body: [
        "A second studio Mac shows the same processor family and macOS 13. It clears both listed requirements for Sensay. Verify the file and developer before installation, then test a caption in the scanning app’s actual text field. A compatible download can still meet a field that won’t accept a paste."
      ]
    }
  ],
  cta: [
    "Keep the",
    "scanner working.",
    "On the Mac that needs macOS 12, rule out Sensay 0.3.1. Try a caption with built-in Dictation if available while you check the other app’s minimum OS."
  ],
  related: [
    "A063",
    "A062"
  ]
};
