import type { StorySource } from "./types";

export const story104: StorySource = {
  id: "A104",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Hyprland",
  headline: [
    "Before dictation starts",
    "at login on Hyprland"
  ],
  summary: "Launch the app manually in your Hyprland session first. Check the Wayland interfaces its input method needs, the shortcut and an actual insertion. Enable one startup mechanism only after the manual launch works.",
  cover: {
    type: "mind-map",
    title: "Before the next login",
    topic: "Hyprland",
    branches: [
      {
        label: "Interfaces",
        detail: "Compare the app’s required protocol with what this session advertises."
      },
      {
        label: "Bindings",
        detail: "Look for the same key combination in the active compositor bindings."
      },
      {
        label: "Startup",
        detail: "Use one launcher and check for a single working instance after login."
      }
    ]
  },
  lead: "You start dictation from the menu and get one tray icon. On the next login there are two. Sometimes one shortcut brings up a prompt and another copy is already listening.",
  chapters: [
    {
      label: "The session",
      title: "Read the running configuration",
      body: [
        "Save your work. From a terminal inside the session, run the first two commands below. The third needs the wayland-utils package. Keep the output local since bindings can include your own paths and commands.",
        {
          label: "Inspect the current session",
          template: "hyprctl version\nhyprctl binds\nwayland-info"
        },
        {
          intro: "Match the version reported by",
          link: "https://wiki.hypr.land/configuring/core/advanced-configuration/using-hyprctl/",
          label: "hyprctl",
          outro: " to the Hyprland documentation. Look for your proposed shortcut under binds. If you see a numeric modmask, find the key or keycode and compare the entry with the binding in your active configuration. Try another combination in the app if that chord already launches a program."
        }
      ]
    },
    {
      label: "The protocol",
      title: "Check one requirement at a time",
      body: [
        {
          intro: "Look up the app’s insertion method. For example, if it requires a virtual keyboard, search the",
          link: "https://man.archlinux.org/man/extra/wayland-utils/wayland-info.1.en",
          label: "advertised Wayland interfaces",
          outro: " for the exact name it documents, such as zwp_virtual_keyboard_manager_v1. An advertised name alone cannot establish that the app can use it."
        },
        "Launch one copy manually. In a plain editor dictate “one lantern”. Stop and check for one insertion. If you have a transcript but no text, try a supported paste method before changing startup settings."
      ]
    },
    {
      label: "The login",
      title: "Choose one owner",
      body: [
        {
          intro: "Check both the app’s launch preference and your",
          link: "https://wiki.hypr.land/configuring/core/autostart/",
          label: "Hyprland autostart configuration",
          outro: ". If you choose the app’s preference, leave out a second startup command. Save your documents before signing out."
        }
      ]
    }
  ],
  cta: [
    "Count the",
    "lanterns.",
    "After signing back in, check for one running copy. Dictate “two lanterns” once into a fresh note. A doubled sentence warrants checking both the binding and startup entries."
  ],
  related: [
    "A103",
    "A111"
  ]
};
