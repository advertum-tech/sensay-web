import type { StorySource } from "./types";

export const story103: StorySource = {
  id: "A103",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Sway",
  headline: [
    "Check a dictation shortcut,",
    "overlay and text input on Sway"
  ],
  summary: "Treat the shortcut, recording indicator and text insertion as three separate tests. Sway can report when it runs a configured binding. Use the app’s own controls to check recording and try the result in a plain editor.",
  cover: {
    type: "mind-map",
    title: "Three checks on Sway",
    topic: "One short phrase",
    branches: [
      {
        label: "Shortcut",
        detail: "Did Sway execute the configured binding?"
      },
      {
        label: "Overlay",
        detail: "Does the app record even if the indicator is missing?"
      },
      {
        label: "Text",
        detail: "Did the new transcript reach the focused field?"
      }
    ]
  },
  lead: "The panel meter moves. No floating microphone appears over the terminal. A minute later you find yesterday’s words in the clipboard. None of that tells you whether today’s shortcut started a recording.",
  chapters: [
    {
      label: "The binding",
      title: "Watch Sway respond",
      body: [
        {
          intro: "If your shortcut is defined in the",
          link: "https://man.archlinux.org/man/extra/sway/sway.5.en",
          label: "Sway config",
          outro: ", start this monitor in a terminal in the same session. Focus a blank editor with the terminal still visible. Press the shortcut once. If that starts a recording, stop it in the app. Check the terminal for the matching command. Return to the terminal and press Ctrl+C to stop the monitor. That key combination only stops swaymsg."
        },
        {
          label: "Monitor configured bindings",
          template: "swaymsg -m -t subscribe '[\"binding\"]'"
        },
        {
          intro: "An event means Sway ran a binding. Check the command it reports. A binding can invoke the wrong program. Shortcuts registered only inside an app can be invisible to this",
          link: "https://man.archlinux.org/man/sway-ipc.7.en",
          label: "Sway event stream"
        }
      ]
    },
    {
      label: "The indicator",
      title: "Start from the app",
      body: [
        "With the app’s own record control, if available, say “Pear tree” and stop. Check for a fresh entry in its history or a changed recording state. A new transcript with no overlay gives you a display problem to investigate separately. Check the app’s overlay preference and other outputs before changing microphone permissions."
      ]
    },
    {
      label: "The destination",
      title: "Use a blank text editor",
      body: [
        {
          intro: "Focus an editor, trigger the working shortcut and say “Plum tree”. Stop. Check the editor first. If the words are there, leave them alone. If the field is empty and you have “Plum tree” in",
          link: "https://www.sensay.app/facts",
          label: "Sensay’s Linux history",
          outro: ", copy that entry and try pasting into the same editor. If paste works, check the automatic insertion method supported by your app and compositor."
        }
      ]
    }
  ],
  cta: [
    "Compare the",
    "two trees.",
    "A pear in history and a plum in the editor let you identify which attempt worked. A missing overlay alone settles neither test."
  ],
  related: [
    "A104",
    "A107"
  ]
};
