import type { StorySource } from "./types";

export const story102: StorySource = {
  id: "A102",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "GNOME setup",
  headline: [
    "Speech to text on",
    "a GNOME desktop"
  ],
  summary: "For GNOME 46 on Wayland, one route is Sensay for Linux 0.2.1 with its GNOME Shell extension. Check your microphone and activation key, then dictate into Text Editor. A recording indicator alone doesn’t confirm that the paragraph arrived.",
  cover: {
    type: "flowchart",
    title: "From GNOME to a paragraph",
    steps: [
      {
        label: "Session",
        detail: "Check the GNOME version and look for Wayland."
      },
      {
        label: "Setup",
        detail: "Open Sensay. If prompted, sign out and back in to load the extension."
      },
      {
        label: "Capture",
        detail: "Select your input. Hold the configured key in Text Editor."
      },
      {
        label: "Insertion",
        detail: "Release and wait. If the editor stays empty, inspect History."
      }
    ]
  },
  lead: "The microphone level moves. A small recording indicator appears. Then it disappears and the note still says nothing. Three different parts of the desktop have a say in that last step.",
  chapters: [
    {
      label: "The session",
      title: "Identify the desktop before installing",
      body: [
        {
          intro: "In a terminal inside the graphical session, run gnome-shell --version and echo $XDG_SESSION_TYPE as separate commands. This example uses GNOME Shell 46 and wayland. If the second answer is empty or says x11, check",
          storyId: "A100",
          label: "which session is active",
          outro: " before troubleshooting the extension."
        },
        {
          intro: "On an Ubuntu x86_64 installation, choose the amd64 DEB from",
          link: "https://www.sensay.app/download",
          label: "Sensay’s Linux downloads",
          outro: ". Review the package’s keyboard-input and virtual-input access before installing. If your machine is managed, check with its administrator first. Use the package installer for your distribution."
        }
      ]
    },
    {
      label: "The extension",
      title: "Give the desktop a chance to load it",
      body: [
        "Start Sensay. The Linux client tries to install and enable its GNOME Shell extension at launch. Newly installed extension files may need a new login. If requested, save your work, sign out and sign back in, then start Sensay again. Look for the Sensay extension in Extensions if that app is available.",
        {
          intro: "Open Settings → Sound → Input in GNOME. Check the",
          link: "https://help.gnome.org/gnome-help/sound-usemic.html",
          label: "input level",
          outro: " while speaking. Run sensay settings and select the same device. Read the Activation key. For hosted recognition choose Sensay Whisper or Sensay Parakeet, stay online and use a nonprivate sample."
        }
      ]
    },
    {
      label: "The proof",
      title: "Read the first paragraph",
      body: [
        "Click in a new Text Editor document. Hold the configured key, say “The rehearsal begins after lunch. The hall is upstairs.” Release the key and leave the editor focused until processing ends.",
        "If the note stays blank, run sensay history. Find the entry for that take. “Transcribing” means the result is pending. With “No text returned”, check the selected input and try a short, clear sentence. For “Interrupted” or a failure, read the message and resolve the interruption before trying again. With no new entry, recheck activation and audio input.",
        "A completed transcript and a blank note point to insertion. Check for an extension or paste error. Copy only the finished text. Go back to Text Editor, check that the paragraph hasn’t arrived in the meantime, and paste only if the destination is still empty."
      ]
    }
  ],
  cta: [
    "Check both",
    "sentences.",
    "Save the note and reopen it. Can you find both the time and the location without opening Sensay?"
  ],
  related: [
    "A009",
    "A311"
  ]
};
