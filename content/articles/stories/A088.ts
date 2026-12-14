import type { StorySource } from "./types";

export const story088: StorySource = {
  id: "A088",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Windows on ARM",
  headline: [
    "Will a dictation app run",
    "on Windows on ARM?"
  ],
  summary: "Look for an ARM64 Windows installer and explicit support for your Windows version. Windows 11 on Arm can emulate many x64 apps, but that doesn’t confirm a specific app’s recording shortcut, drivers or paste behavior. Sensay currently lists a Windows x64 build.",
  cover: {
    type: "decision-tree",
    title: "Is the Windows build confirmed for this ARM PC?",
    question: "Does the vendor support this build on your Windows version and ARM processor?",
    yes: {
      label: "Check the workflow",
      detail: "Verify required drivers and test microphone, shortcut and insertion in the real editor."
    },
    no: {
      label: "Leave it unconfirmed",
      detail: "Ask about native ARM64 and supported emulation. A generic 64-bit label is insufficient."
    }
  },
  lead: "A touring musician needs to enter notes between takes. The laptop runs Windows 11 on Arm, and a USB audio interface supplies the microphone. The software list has a green check for Windows 11. That leaves two questions open.",
  chapters: [
    {
      label: "The executable",
      title: "Which architecture did the vendor mean?",
      body: [
        "In Settings → System → About, read System type and the Windows edition. On an ARM-based PC, check whether the download actually says Windows ARM64. A Mac or Linux ARM64 file won’t help.",
        {
          intro: "",
          link: "https://learn.microsoft.com/en-us/windows/arm/apps-on-arm-x86-emulation",
          label: "Microsoft’s emulation guide",
          outro: " distinguishes Windows 11 on Arm, which supports x86 and x64 app emulation, from Windows 10 on Arm, which supports x86 emulation only. Drivers need native support."
        }
      ]
    },
    {
      label: "The microphone",
      title: "Ask about the whole path",
      body: [
        "Check whether the interface needs its own driver and whether that driver supports Windows on Arm. Try the laptop’s built-in mic separately in Windows Sound settings. If it works and the interface doesn’t, you’ve isolated a hardware path worth checking before switching apps.",
        "Ask the vendor whether its recording shortcut works with the editor in front and whether it has tested inserting text there. Give the Windows version, processor type, interface and editor name."
      ]
    },
    {
      label: "The shortlist",
      title: "Check the current downloads",
      body: [
        {
          intro: "On December 14, 2026,",
          link: "https://handy.computer/download",
          label: "Handy 0.10.3",
          outro: " listed a Windows ARM64 installer. Confirm its remaining requirements before installing."
        },
        {
          intro: "The",
          link: "https://www.sensay.app/download",
          label: "Sensay Windows download",
          outro: " is listed for x64. Leave ARM compatibility unconfirmed unless the publisher verifies your configuration."
        }
      ]
    }
  ],
  cta: [
    "Use one",
    "take number.",
    "With an approved setup, dictate “Take twelve needs another pass” into an unsent note. Check the number and repeat with the interface you’ll use during recording."
  ],
  related: [
    "A160",
    "A043"
  ]
};
