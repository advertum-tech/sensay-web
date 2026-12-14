import type { StorySource } from "./types";

export const story101: StorySource = {
  id: "A101",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Linux internals",
  headline: [
    "Who hears your dictation key",
    "on Wayland?"
  ],
  summary: "Wayland normally delivers ordinary key presses to the focused surface. A background dictation app needs a separate way to notice its shortcut. Some apps register an action through the desktop portal. Sensay for Linux 0.2.1 reads keyboard device events through evdev instead.",
  cover: {
    type: "architecture",
    title: "One possible route through the desktop portal",
    from: {
      label: "Dictation app",
      detail: "Requests a shortcut for a named action.",
      icon: "desktop"
    },
    to: {
      label: "Wayland desktop",
      detail: "The portal backend works with the desktop and compositor.",
      icon: "server"
    },
    request: "Bind the action",
    response: "Activation and release events"
  },
  lead: "Your recorder is listening for a shortcut. You click in a code editor, press the key and nothing happens. The first question I’d ask is which program you expected to receive that press.",
  chapters: [
    {
      label: "Focus",
      title: "The editor got there first",
      body: [
        {
          intro: "A Wayland compositor manages keyboard focus. In the ordinary",
          link: "https://wayland.freedesktop.org/docs/html/apa.html",
          label: "Wayland keyboard protocol",
          outro: ", a client learns when its surface gains or loses focus. There’s no general feed of every other application’s typing in that exchange."
        },
        "A shortcut handled inside the recorder’s own window can seem perfectly reliable until you click in the editor. A key that only works with the recorder in front is a clue about scope. It doesn’t tell you anything about the microphone yet."
      ]
    },
    {
      label: "A named action",
      title: "What the diagram leaves out",
      body: [
        {
          intro: "An application using the",
          link: "https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.GlobalShortcuts.html",
          label: "Global Shortcuts portal",
          outro: " requests a binding. With support from the desktop backend and a successful binding, it can receive activation and deactivation signals even while another window has focus."
        },
        "If that’s your app’s route, check whether your desktop supports the portal and which shortcut it actually assigned. A requested key can differ from the binding you got."
      ]
    },
    {
      label: "The device route",
      title: "What Sensay listens to",
      body: [
        "Sensay for Linux 0.2.1 uses evdev to notice the configured key going down and up. Its setup rules can grant the active local user access to keyboard devices. That permission is broad enough to expose other keystrokes to processes running as that user. Check the access policy with your administrator before enabling it.",
        "First check the session type. If it’s X11, use the X11 setup guide below. On Wayland, try the same physical key in two blank local editors. Watch for recording in each. If neither starts and Sensay reports keyboard access is off, review that device access. If only one starts, note the active app and binding before assuming a system-wide permission failure.",
        {
          intro: "If both recordings start and the words appear in History, the key did its job. A blank editor now points to a different question about",
          storyId: "A011",
          label: "Wayland text insertion"
        }
      ]
    }
  ],
  cta: [
    "Follow the",
    "key press.",
    "Record the session type, shortcut mechanism and first missing signal. Check insertion if this attempt’s words are in History but missing from the editor."
  ],
  related: [
    "A100",
    "A012"
  ]
};
