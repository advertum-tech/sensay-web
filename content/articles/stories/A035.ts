import type { StorySource } from "./types";

export const story035: StorySource = {
  id: "A035",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Linux alternatives",
  headline: [
    "Wispr Flow alternatives",
    "for a Linux desktop"
  ],
  summary: "On Ubuntu ARM64, try Sensay for hosted recognition or Handy for an on-device model. Wispr Flow lists x86_64 for Linux. Check the editor’s comment field before you commit to a replacement.",
  cover: {
    type: "comparison",
    title: "An Ubuntu ARM64 workstation running a drawing editor",
    criterion: "App",
    options: [{ label: "Install first" }, { label: "Check in the comment box" }],
    rows: [
      {
        label: "Sensay",
        values: [
          "Get the ARM64 DEB. Hosted recognition sends audio over the network.",
          "On GNOME Wayland, check the Shell extension. Release the shortcut and wait for the comment.",
        ],
      },
      {
        label: "Handy",
        values: [
          "Get the arm64 DEB and download a local speech model.",
          "Check your desktop’s paste helper. With manual paste selected, press Ctrl + V yourself.",
        ],
      },
    ],
  },
  lead: "A reviewer moves from a laptop running Flow to an ARM64 workstation. She wants to keep dictating short comments beside a drawing. The comment editor is the one part of her setup she can’t change.",
  chapters: [
    {
      label: "Availability",
      title: "Does the existing tool fit?",
      body: [
        {
          intro: "As of December 16, 2026,",
          link: "https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements",
          label: "Wispr’s device requirements",
          outro: " list only x86_64 for Linux. If you have an x86_64 workstation, look for a Linux installer available to your account. An ARM64 workstation needs a different build."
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
        {
          intro: "Find out whether the drawing app is running under X11 or",
          storyId: "A011",
          label: "Wayland on GNOME or KDE",
          outro: ". Sensay 0.2.1 uses a Shell extension on GNOME Wayland. We haven’t verified automatic insertion in the KDE drawing editor. Test recording and paste separately.",
        },
        {
          intro: "For Handy on GNOME or KDE Wayland, the",
          link: "https://handy.computer/docs/linux",
          label: "Linux guide",
          outro: " lists ydotool and wl-clipboard. If helpers are unavailable, set Paste Method to None and paste the copied text yourself.",
        },
        "Open a sample drawing. Place the cursor inside a comment and dictate “Lift the legend above the scale.” Check whether you can change “above” to “below” there. If only a separate transcript appears, try pasting it into the comment by hand where allowed.",
      ]
    }
  ],
  cta: [
    "Keep the",
    "drawing open.",
    "Decide whether one manual paste per comment is acceptable. If direct entry is essential, reject a tool that only produces a separate transcript."
  ],
  related: [
    "A038",
    "A110"
  ]
};
