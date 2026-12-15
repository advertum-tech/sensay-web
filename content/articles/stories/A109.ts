import type { StorySource } from "./types";

export const story109: StorySource = {
  id: "A109",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Linux tray",
  headline: [
    "Find a missing",
    "Linux dictation tray icon"
  ],
  summary: "Try the dictation shortcut before reopening the app. If it still types, check whether your panel supports the app’s tray format and whether it hides the icon. On GNOME you may need a compatible indicator extension.",
  cover: {
    type: "decision-tree",
    title: "A running app with no visible icon",
    question: "Does your panel support the app’s tray format?",
    yes: {
      label: "Check hidden entries",
      detail: "Expand the tray and review visibility settings for that app."
    },
    no: {
      label: "Find a host",
      detail: "Check your desktop’s indicator support or open the app’s controls directly."
    }
  },
  lead: "You used to open History by clicking a little microphone. After changing desktops, the same spot on the panel shows the weather. It’s surprisingly easy to end up starting a second copy while looking for the first.",
  chapters: [
    {
      label: "Without a menu",
      title: "Ask for a sentence",
      body: [
        "Focus an empty practice note and use the shortcut you already know. Say “Clouds over the harbor” and stop. If those words arrive, you have a working route to the editor. Look for the app in the system monitor if nothing happens. If it’s absent, launch it once and repeat.",
        "For the packaged Sensay 0.2.1 command on Linux, run sensay history in a desktop terminal to open History or sensay settings to reach Settings. These commands can start the app if it’s closed. A new transcript with an empty editor points to an additional insertion problem."
      ]
    },
    {
      label: "On the panel",
      title: "Find a place to show the icon",
      body: [
        "Sensay publishes a StatusNotifierItem. On a panel supporting that format, expand any hidden indicators and open the tray’s visibility settings. If Sensay is listed as hidden, choose to show it. If you’re unsure about support, check your panel’s documentation for StatusNotifierItem.",
        {
          intro: "On GNOME, look for",
          link: "https://extensions.gnome.org/extension/615/appindicator-support/",
          label: "AppIndicator and KStatusNotifierItem Support",
          outro: " in your extensions. If already installed and compatible, enable it where allowed. Check your Shell version and local policy before adding an extension."
        },
        "When a suitable panel is available, save your work and try a fresh login if the app started before the panel. Verify the icon by opening History from it. Without a tray host, keep the direct commands handy."
      ]
    }
  ],
  cta: [
    "Check the",
    "weather report.",
    "Open History without using the tray and look for the line about clouds. A missing line calls for a recording check too."
  ],
  related: [
    "A106",
    "A115"
  ]
};
