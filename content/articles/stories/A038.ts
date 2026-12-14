import type { StorySource } from "./types";

export const crossPlatform: StorySource = {
  id: "A038",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  topic: "Cross-platform apps",
  headline: ["Dictation apps for Mac,", "Windows and Linux"],
  summary: "Sensay and Handy both offer dictation downloads for Mac, Windows and Linux. Check the processor and OS on each machine first. For Windows on ARM, Handy lists an ARM64 installer while Sensay lists x64. Having the same app on three computers says nothing about whether your transcripts sync.",
  cover: {
    type: "mind-map", title: "Can all three computers use a listed Sensay build?",
    topic: "Sensay desktop downloads",
    branches: [
      { label: "Mac", detail: "macOS 13 or later. In About This Mac, choose Apple silicon for Chip or Intel for Processor with an Intel name." },
      { label: "Windows", detail: "Windows 10 or 11 on x64. Check System type in Settings → System → About. Stop for ARM." },
      { label: "Linux", detail: "Match x86_64 or ARM64 to the installed system. Check the package format for your distribution too." },
    ],
  },
  lead: "There’s a Mac at the front desk, a Windows laptop in the van and an Ubuntu workstation in the studio. You want to dictate a caption at any of them. You’d also like to start a caption in the van and finish it in the studio. Those two wishes need separate tests.",
  chapters: [
    {
      label: "The inventory",
      title: "Match each machine to a file",
      body: [
        { intro: "Here’s a sample inventory using the", link: "https://www.sensay.app/download", label: "Sensay download list", outro: " checked on December 14, 2026. These are matches on paper. Get approval for software and speech processing on each work computer before installing anything." },
        { intro: "Front desk. Choose Apple menu → About This Mac. Look for", link: "https://support.apple.com/en-us/116943", label: "Chip or Processor", outro: ". Here, Chip shows Apple M2 and the OS is macOS 14. That points to the Apple silicon DMG for Sensay 0.3.1. If Processor shows an Intel name, choose the Intel DMG. Both require macOS 13 or later." },
        { intro: "Van. Settings → System → About shows Windows 11 and an x64-based processor with a 64-bit OS. The listed file is the x64 EXE. The Sensay 0.3.1 EXE we checked had no embedded digital signature. Follow the", storyId: "A078", label: "Windows installer checks", outro: " and pause until you can verify the publisher. A matching processor alone doesn’t clear this step." },
        "Studio. On Ubuntu, dpkg --print-architecture prints arm64 in this example. Choose the ARM64 DEB for Sensay 0.2.1. An amd64 result points to the x86_64 DEB. If your result is different, stop and check the available packages.",
      ],
    },
    {
      label: "One change",
      title: "What if the van gets a new laptop?",
      body: [
        { intro: "Replace just the Windows laptop with an ARM64 machine. That breaks the three-way match for Sensay’s listed builds. On the", link: "https://handy.computer/download", label: "Handy 0.10.3 download page", outro: " you’ll find a Windows ARM64 installer as well as an Apple silicon DMG and an ARM64 DEB. The original x64 Windows laptop has a Handy download too." },
        { intro: "If you need one tool across all three, that gives you another candidate to check with IT. Review the system requirements and", link: "https://handy.computer/docs", label: "Handy’s model setup", outro: " on each machine. Leave room for a local speech model and check microphone and insertion permissions on each desktop." },
        "If you need to use all three computers without a subscription, check how long the free offer lasts too. Handy is open source and free. Sensay’s current offer covers its private beta.",
      ],
    },
    {
      label: "The caption",
      title: "Can you finish it somewhere else?",
      body: [
        "Once a tool is approved and set up, open a blank note on each computer in turn. Dictate “Blue awning above the door” and change “blue” to “green” by hand. If all three notes are editable, you’ve tested text entry in those fields.",
        "For a separate sync test, dictate a unique caption on the laptop only. Look for that line in the app’s history on the workstation without copying it. Check the app’s sync documentation and account settings before counting on it. A network connection for speech recognition alone proves nothing about history sharing.",
        { intro: "If all you need is the caption, save it in a work document you’re allowed to open on both machines. If your team already uses", storyId: "A019", label: "voice typing in Google Docs", outro: ", try saving the caption there. Open that same document in the studio and finish the edit. This works even if each computer keeps its own dictation history." },
      ],
    },
  ],
  cta: ["Check the", "odd one out.", "Start with the computer that has the fewest installer choices. Verify the file and publisher there before setting up the other two."],
  related: ["A037", "A098"],
};
