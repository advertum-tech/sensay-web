import type { StorySource } from "./types";

export const story062: StorySource = {
  id: "A062",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Mac downloads",
  headline: [
    "Apple silicon or Intel?",
    "Choose the right dictation app"
  ],
  summary: "Open the Apple menu and choose About This Mac. A line labeled Chip with an Apple chip name points to Apple silicon. Processor with an Intel name points to Intel. Match the file to that line and check the minimum macOS version separately.",
  cover: {
    type: "decision-tree",
    title: "Which of the two Mac downloads fits?",
    question: "Does About This Mac show Chip with an Apple chip name?",
    yes: {
      label: "Apple silicon",
      detail: "Look for the Mac Apple silicon build. Sensay calls it arm64. Check the OS minimum."
    },
    no: {
      label: "Read Processor",
      detail: "An Intel name means the Mac Intel build. If neither label matches, stop and check. Confirm the OS minimum too."
    }
  },
  lead: "A shared download folder has two disk images with the same version number. One filename ends in arm64.dmg. The other ends in x64.dmg. The later download is simply the one somebody clicked last.",
  chapters: [
    {
      label: "One computer at a time",
      title: "Read what the Mac calls its processor",
      body: [
        {
          intro: "Check the menu on the Mac that will actually run the program.",
          link: "https://support.apple.com/en-us/116943",
          label: "Apple’s identification guide",
          outro: " explains the difference between Chip and Processor. The word “Apple” on the case tells you nothing about which version to use."
        },
        "Imagine Chip reads Apple M1. Pick Apple silicon. If a second machine says Processor and lists an Intel Core i7, pick Intel there. An Apple chip needn’t have a name beginning with M for the Chip rule to work."
      ]
    },
    {
      label: "One more line",
      title: "Look beneath the processor information",
      body: [
        {
          intro: "On the",
          link: "https://www.sensay.app/download",
          label: "Sensay download page",
          outro: ", version 0.3.1 requires macOS 13 or later for both files. With macOS 14, the first Mac takes arm64.dmg and the second takes x64.dmg. If either Mac is on macOS 12, neither of those files fits that computer."
        },
        "Some vendors offer one universal build. Check the supported architectures in that release’s requirements. When in doubt, identify the Mac before asking the vendor, and use only a verified official download."
      ]
    }
  ],
  cta: [
    "Name the",
    "two files.",
    "For each computer, write down the processor line and OS version. Check both against the download before opening a disk image."
  ],
  related: [
    "A063",
    "A005"
  ]
};
