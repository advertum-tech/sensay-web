import type { StorySource } from "./types";

export const crossPlatform: StorySource = {
  id: "A038",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Cross-platform apps",
  headline: ["Dictation apps for Mac,", "Windows and Linux"],
  summary: "Sensay and Handy list downloads for Mac, Windows and Linux. If one machine runs Windows on ARM, start with Handy’s ARM64 installer. Sensay lists only x64 for Windows.",
  cover: {
    type: "comparison",
    title: "Desktop installers checked December 16, 2026",
    criterion: "Computer",
    options: [{ label: "Sensay" }, { label: "Handy 0.10.3" }],
    rows: [
      { label: "Mac · Apple silicon", values: ["0.3.1 ARM64 DMG, macOS 13+", "aarch64 DMG"] },
      { label: "Mac · Intel", values: ["0.3.1 x64 DMG, macOS 13+", "x64 DMG"] },
      { label: "Windows · x64", values: ["0.3.1 EXE for Windows 10 or 11", "x64 EXE or MSI"] },
      { label: "Windows · ARM64", values: ["No native build listed", "ARM64 EXE or MSI"] },
      { label: "Linux · x86_64", values: ["0.2.1 DEB, RPM or AppImage", "amd64 DEB or AppImage, x86_64 RPM"] },
      { label: "Linux · ARM64", values: ["0.2.1 DEB, RPM or AppImage", "arm64 DEB, aarch64 RPM or AppImage"] },
    ],
  },
  lead: "There’s a Mac at the front desk, a Windows laptop in the van and an Ubuntu workstation in the studio. You want to dictate a caption at any of them. You’d also like to start a caption in the van and finish it in the studio. Those two wishes need separate tests.",
  chapters: [
    {
      label: "The inventory",
      title: "Match each machine to a file",
      body: [
        {
          intro: "Match each computer to the",
          link: "https://www.sensay.app/download",
          label: "Sensay download list",
          outro: " and the Handy releases below. The table covers installer availability on December 16, 2026. Direct insertion in these six environments remains untested here. Get approval for software and speech processing before using a work machine.",
        },
        {
          intro: "On the",
          link: "https://handy.computer/download",
          label: "Handy download list",
          outro: ", the Mac labels refer to the processor. On Linux, amd64 means x86_64 and aarch64 means ARM64. Verify the package format as well as the architecture.",
        },
        {
          intro: "Front desk. Choose Apple menu → About This Mac. Look for",
          link: "https://support.apple.com/en-us/116943",
          label: "Chip or Processor",
          outro: ". Here, Chip shows Apple M2 and the OS is macOS 14. That points to the Apple silicon DMG for Sensay 0.3.1. If Processor shows an Intel name, choose the Intel DMG. Both require macOS 13 or later.",
        },
        {
          intro: "Van. Settings → System → About shows Windows 11 and an x64-based processor with a 64-bit OS. The listed file is the x64 EXE. The Sensay 0.3.1 EXE we checked had no embedded digital signature. Follow the",
          storyId: "A078",
          label: "Windows installer checks",
          outro: " and pause until you can verify the publisher. A matching processor alone doesn’t clear this step.",
        },
        "Studio. On Ubuntu, dpkg --print-architecture prints arm64 in this example. Choose the ARM64 DEB for Sensay 0.2.1. An amd64 result points to the x86_64 DEB. If your result is different, stop and check the available packages.",
      ],
    },
    {
      label: "One change",
      title: "What if the van gets a new laptop?",
      body: [
        "Replace just the Windows laptop with an ARM64 machine. That breaks the three-way match for Sensay’s listed builds. Handy lists a native Windows ARM64 installer, an Apple silicon DMG and an ARM64 DEB.",
        { intro: "If you need one tool across all three, that gives you another candidate to check with IT. Review the system requirements and", link: "https://handy.computer/docs", label: "Handy’s model setup", outro: " on each machine. Leave room for a local speech model and check microphone and insertion permissions on each desktop." },
        "If you need to use all three computers without a subscription, check how long the free offer lasts too. Handy is open source and free. Sensay is free for a limited time and needs no account on any of the three. Recheck its offer before you set up the last machine.",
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
