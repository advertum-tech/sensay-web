import type { StorySource } from "./types";

export const story035: StorySource = {
  id: "A035",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Linux alternatives",
  headline: [
    "Wispr Flow alternatives",
    "for a Linux desktop"
  ],
  summary: "Consider Sensay for a packaged Linux client with hosted recognition or Handy for speech recognition on your computer. Match your architecture, desktop session and editor before you commit. Wispr’s Linux requirements mention x86_64 only, so check the current installer for your account.",
  cover: {
    type: "mind-map",
    title: "Three checks for a Linux replacement",
    topic: "Your workstation",
    branches: [
      {
        label: "Package",
        detail: "Match your distribution and installed architecture. A DEB for ARM64 and one for amd64 are different files."
      },
      {
        label: "Desktop",
        detail: "Identify X11 or Wayland and the desktop environment before following shortcut or paste instructions."
      },
      {
        label: "Editor",
        detail: "Insert a test comment in your usual editor. Check whether automatic insertion or manual paste fits the job."
      }
    ]
  },
  lead: "A reviewer moves from a laptop running Flow to an ARM64 workstation. She wants to keep dictating short comments beside a drawing. The comment editor is the one part of her setup she can’t change.",
  chapters: [
    {
      label: "Availability",
      title: "Does the existing tool fit?",
      body: [
        {
          intro: "On December 14, 2026,",
          link: "https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements",
          label: "Wispr’s device requirements",
          outro: " listed x86_64 for Linux. Its download page also showed a Linux interest form in the version we checked. For x86_64, confirm that you can actually obtain an official installer. For ARM64, don’t count on that build."
        }
      ]
    },
    {
      label: "Two candidates",
      title: "Start with the model you can use",
      body: [
        {
          intro: "Say the workstation runs Ubuntu and dpkg --print-architecture returns arm64. The",
          link: "https://www.sensay.app/download",
          label: "Sensay download list",
          outro: " includes an ARM64 DEB. With installation and microphone access approved, you can hold the recording key to speak and release to insert. Hosted recognition sends your voice recording to a speech service over the network."
        },
        {
          intro: "If spoken comments have to be processed locally, check",
          link: "https://handy.computer/download",
          label: "Handy’s Linux packages",
          outro: ". Its ARM64 DEB is another candidate. Download a suitable language model before trying local recognition. Check how much storage it needs and whether the machine can run it."
        }
      ]
    },
    {
      label: "The drawing",
      title: "Test the part you can’t replace",
      body: [
        "Check the session and follow the matching setup for your desktop. For example, Sensay 0.2.1 uses a Shell extension for GNOME on Wayland. A working shortcut alone doesn’t demonstrate that paste works.",
        "Open a sample drawing. Place the cursor inside a comment and dictate “Lift the legend above the scale.” Check whether you can change “above” to “below” there. If only a separate transcript appears, try pasting it into the comment by hand where allowed."
      ]
    }
  ],
  cta: [
    "Keep the",
    "drawing open.",
    "Decide whether one manual paste per comment is acceptable. If direct entry is essential, reject a tool that only produces a separate transcript."
  ],
  related: [
    "A011",
    "A110"
  ]
};
