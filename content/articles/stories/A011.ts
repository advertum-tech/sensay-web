import type { StorySource } from "./types";

export const story011: StorySource = {
  id: "A011",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Linux desktops",
  headline: [
    "Dictation on Wayland",
    "in GNOME and KDE"
  ],
  summary: "In Sensay for Linux 0.2.1, GNOME on Wayland uses a Shell extension for insertion. On KDE Plasma Wayland, check clipboard support and access to virtual input. First look for a new transcript so you know whether recognition succeeded.",
  cover: {
    type: "comparison",
    title: "Where does Sensay 0.2.1 send the words?",
    criterion: "Check",
    options: [
      {
        label: "GNOME on Wayland"
      },
      {
        label: "KDE Plasma on Wayland"
      }
    ],
    rows: [
      {
        label: "Delivery",
        values: [
          "The GNOME Shell extension handles insertion.",
          "The clipboard route needs compositor support and a way to trigger paste."
        ]
      },
      {
        label: "Check",
        values: [
          "Confirm that the extension loaded after setup.",
          "Check the device setup for virtual input and test ordinary paste."
        ]
      },
      {
        label: "If only History has text",
        values: [
          "Copy the new transcript to a note.",
          "Copy the new transcript to a note."
        ]
      }
    ]
  },
  lead: "Two people update an equipment log. One has a complete sentence in History and an empty log. The other sees no transcript at all. Before blaming Wayland, separate those two reports.",
  chapters: [
    {
      label: "A shared test",
      title: "Find a phrase you can identify",
      body: [
        {
          intro: "Start with the",
          link: "https://www.sensay.app/download",
          label: "Linux installer for your processor",
          outro: ". The routes above describe Sensay 0.2.1. They say how the app attempts insertion. Your editor still needs its own test.",
        },
        {
          intro: "In a terminal on that desktop, run echo $XDG_SESSION_TYPE and echo $XDG_CURRENT_DESKTOP. If either result is unclear,",
          storyId: "A100",
          label: "identify the graphical session",
          outro: " before testing the shortcut.",
        },
        "If the first command prints x11, use the X11 paste route instead. For wayland, match the second result to GNOME or KDE. In a plain graphical editor type “Bench” and leave the cursor on the next line. With a working microphone and a reachable speech service, hold the configured key and dictate “Calipers returned to the red drawer.” Release and stay in the editor.",
        "Check the editor first and then the newest entry in History. If there’s no matching text, check whether recording started and whether the service returned an error. Reconfiguring paste won’t recover words that were never recognized.",
      ]
    },
    {
      label: "GNOME",
      title: "Did the extension load?",
      body: [
        "On GNOME Wayland, Sensay asks its Shell extension to deliver the text. If Sensay reports that the extension is unavailable after setup, save your work and sign out and back in. GNOME loads newly installed extension files on a fresh login. Start Sensay again and repeat with a blue drawer."
      ]
    },
    {
      label: "KDE Plasma",
      title: "Can the editor accept the paste?",
      body: [
        "On KDE, this release can use compositor clipboard support and a virtual keyboard through uinput to send Ctrl + V. Confirm device access with your administrator. Leave system access rules alone if you’re unsure.",
        "Use a harmless line to test ordinary paste in the editor. If that works but automatic entry fails, copy the transcript from History and use the editor’s Paste command. A terminal may assign a different meaning to Ctrl + V. Keep the exercise in a plain text editor."
      ]
    }
  ],
  cta: [
    "Find the",
    "drawer color.",
    "Look for the latest color in the equipment log. If you have to transfer it manually, copy only the missing line."
  ],
  related: [
    "A101",
    "A139"
  ]
};
