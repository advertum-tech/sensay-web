import type { StorySource } from "./types";

export const story012: StorySource = {
  id: "A012",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Linux X11",
  headline: [
    "Set up and check",
    "dictation on X11"
  ],
  summary: "For Sensay on X11, confirm the local session, complete device setup and test your shortcut in a plain text editor. If the editor is blank but History has a new transcript from this attempt, copy that entry explicitly before you paste it. X11 insertion uses the clipboard and a simulated paste shortcut.",
  cover: {
    type: "flowchart",
    title: "A first line with Sensay on X11",
    steps: [
      {
        label: "Session",
        detail: "In a fresh local terminal, confirm that echo $XDG_SESSION_TYPE returns x11."
      },
      {
        label: "Input",
        detail: "Install the matching package with approval. Open Sensay and check the microphone and activation key."
      },
      {
        label: "Field",
        detail: "Focus a graphical text editor and hold the shortcut while speaking."
      },
      {
        label: "Result",
        detail: "Release, wait in the editor and look for a new History entry from this attempt."
      }
    ]
  },
  lead: "The caption under a diagram reads “Left panel.” Your next words should go directly below it. An empty line after you release the key could mean the words are only one paste away.",
  chapters: [
    {
      label: "Setup",
      title: "Start in the graphical session",
      body: [
        "Open Terminal on the machine running the editor and run echo $XDG_SESSION_TYPE. For anything other than x11, verify the session before following this guide. A terminal connected to another computer can give you the wrong answer.",
        "Choose an approved package for your distribution. The Sensay 0.2.1 DEB and RPM include device access rules for the recording shortcut. An AppImage needs its own setup. You don’t need a GNOME Wayland extension for X11 paste."
      ]
    },
    {
      label: "The caption",
      title: "Leave the cursor on the empty line",
      body: [
        "Launch Sensay and open Settings. Pick the input device, check Activation key and confirm the configured speech service is reachable. Keep any important clipboard text in a saved note before testing.",
        "In a graphical text editor type “Left panel” and press Enter. Hold the shortcut, say “Air enters through the lower vent” and release. Wait for the result. Sensay temporarily puts the transcript on the X11 clipboard and uses XTest to send a paste shortcut."
      ]
    },
    {
      label: "Missing words",
      title: "Copy the exact entry",
      body: [
        "If the line is blank, find a new History entry for this exact attempt. An older caption with the same wording doesn’t count. If there’s no fresh match, check the recording shortcut, input and service first. Otherwise copy that entry explicitly. Sensay can restore the previous clipboard, so pressing Paste without copying may insert something else.",
        {
          figure: {
            type: "decision-tree",
            title: "After copying the matching History entry",
            question: "Does the editor’s Paste command put the vent sentence on the empty line?",
            yes: {
              label: "Manual paste works",
              detail: "Keep the line. Check the editor’s paste shortcut and focus before another automatic test."
            },
            no: {
              label: "Still missing",
              detail: "Check edit access and try pasting into a separate plain note. Keep the transcript until it’s safe."
            }
          }
        }
      ]
    }
  ],
  cta: [
    "Check for",
    "one caption.",
    "Look below Left panel. If the vent sentence is already there, skip the manual paste to avoid a second copy."
  ],
  related: [
    "A100",
    "A098"
  ]
};
