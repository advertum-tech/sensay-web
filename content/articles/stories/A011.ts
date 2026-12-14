import type { StorySource } from "./types";

export const story011: StorySource = {
  id: "A011",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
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
        "Check the session on the affected desktop. If it’s X11, the routes below don’t apply. In a plain graphical editor type “Bench” and leave the cursor on the next line. With a working microphone and a reachable speech service, hold the configured key and dictate “Calipers returned to the red drawer.” Release and stay in the editor.",
        "Check the editor first and then the newest entry in History. If there’s no matching text, check whether recording started and whether the service returned an error. Reconfiguring paste won’t recover words that were never recognized."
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
