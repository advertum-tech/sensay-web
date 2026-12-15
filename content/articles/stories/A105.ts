import type { StorySource } from "./types";

export const story105: StorySource = {
  id: "A105",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Linux permissions",
  headline: [
    "Why a Linux dictation app",
    "asks for keyboard access"
  ],
  summary: "A dictation tool may need keyboard events to hear a shortcut while you work in another app. Simulating a paste can require a second permission. Check which devices a setup rule covers and who gains access before approving it.",
  cover: {
    type: "architecture",
    title: "How Sensay for Linux 0.2.1 hears a key",
    from: {
      label: "Dictation app",
      detail: "Runs as the desktop user and looks for the configured key.",
      icon: "desktop"
    },
    to: {
      label: "Linux input devices",
      detail: "The user’s access to each keyboard determines whether it opens.",
      icon: "server"
    },
    request: "Ask to read a keyboard event device",
    response: "An event stream or a permission error"
  },
  lead: "Imagine saying a sentence into a voice recorder and hearing it back clearly. A dictation tool on the same laptop says keyboard access is off. Why would a working microphone care who can read the keyboard?",
  chapters: [
    {
      label: "Starting a take",
      title: "What the key reader can see",
      body: [
        {
          intro: "Sensay for Linux 0.2.1 watches for a press and a release through",
          link: "https://www.kernel.org/doc/html/next/input/input.html",
          label: "evdev",
          outro: ", the Linux interface for reading events from input devices. The app can watch while your editor has focus. A successful microphone test leaves that capability untested."
        },
        {
          intro: "A",
          link: "https://www.man7.org/linux/man-pages/man7/udev.7.html",
          label: "udev rule",
          outro: " can set device access. Sensay’s rule gives the active local user access to keyboard event devices. Other processes running as that user may also gain access to keystrokes, including keys unrelated to dictation. That scope matters even if you only configure one shortcut."
        }
      ]
    },
    {
      label: "Finishing a take",
      title: "Why a second device appears",
      body: [
        {
          intro: "On some desktops, the tool also needs to generate a paste keystroke. The same setup rule covers /dev/uinput. Linux documents",
          link: "https://www.kernel.org/doc/html/v6.2/input/uinput.html",
          label: "uinput",
          outro: " as a way for programs to emulate input devices. Other insertion methods can use a desktop extension or an input method."
        },
        "Suppose the key already starts recording and your new sentence appears in History. Check whether you can paste the text by hand. If so, investigate the supported insertion method before granting additional device access."
      ]
    },
    {
      label: "The choice",
      title: "Decide for this account",
      body: [
        "Check the access policy on shared or managed machines. If direct device access is too broad, look for a tool using a desktop shortcut portal or an in-window record button. Keep the desktop app running under your own account. Running it as root would give the entire app unnecessary privileges."
      ]
    }
  ],
  cta: [
    "Read the",
    "device names.",
    "For each device in the setup request, identify whether it could read a key or generate one. Leave unexplained access unapproved."
  ],
  related: [
    "A117",
    "A101"
  ]
};
