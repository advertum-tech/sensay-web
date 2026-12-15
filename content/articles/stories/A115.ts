import type { StorySource } from "./types";

export const story115: StorySource = {
  id: "A115",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Linux overlays",
  headline: [
    "Why the dictation bubble",
    "changes across Linux desktops"
  ],
  summary: "A recording overlay depends on the display interface your desktop offers. Test a new phrase and check for a matching result before judging the mic by the missing bubble. On some desktops a session extension handles both the display and insertion.",
  cover: {
    type: "mind-map",
    title: "How Sensay for Linux 0.2.1 draws the indicator",
    topic: "One recording state",
    branches: [
      {
        label: "GNOME on Wayland",
        detail: "A Shell extension receives state changes and draws the indicator."
      },
      {
        label: "Wayland with layer shell",
        detail: "On supported compositors the app draws a surface in a desktop layer."
      },
      {
        label: "X11",
        detail: "The app draws a separate window outside normal window management."
      }
    ]
  },
  lead: "A tiny level meter follows you through three writing apps on one desktop. Change the desktop at sign-in and it vanishes from all three. The microphone, keyboard and laptop came along for the ride.",
  chapters: [
    {
      label: "A fresh result",
      title: "Look for today’s color",
      body: [
        "Open an empty local document. With Sensay, hold the configured shortcut, say “The awning is yellow” and release. Look for yellow in the document and in a new History entry. Yesterday’s “blue” won’t count.",
        {
          intro: "If yellow appears in the document without the meter, you can still dictate. If it only appears in History, you have a recording and an insertion problem to investigate too. If neither shows yellow, look for a fresh recording, an error or evidence of the shortcut in",
          storyId: "A116",
          label: "the Linux journal"
        }
      ]
    },
    {
      label: "The drawing method",
      title: "Identify the desktop at launch",
      body: [
        "Check your session type and desktop. Sensay 0.2.1 chooses its drawing method when it starts. GNOME on Wayland uses the sensay-pill@sensay.app Shell extension. Check whether it’s enabled. Newly installed extension files may need a fresh login. The same extension also helps paste text there.",
        "On other Wayland desktops, a compositor supporting layer shell can give the app a place to draw above ordinary windows. Without a supported method the app can run with no indicator. On X11 it creates its own special window.",
        "If your panel icon disappeared too, check it separately. The permanent menu and the recording indicator have different jobs and can fail independently."
      ]
    }
  ],
  cta: [
    "Change the",
    "awning color.",
    "After a new login, say “The awning is red.” Record whether you saw a meter, a red result in History and a red result in the document."
  ],
  related: [
    "A109",
    "A100"
  ]
};
