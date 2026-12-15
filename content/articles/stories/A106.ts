import type { StorySource } from "./types";

export const story106: StorySource = {
  id: "A106",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Linux startup",
  headline: [
    "Start your Linux dictation app",
    "once at login"
  ],
  summary: "Choose one startup method your graphical session runs. Use desktop autostart for a graphical app on GNOME or KDE, or the appropriate startup command for your compositor. After a fresh login, check for one running copy before launching it yourself.",
  cover: {
    type: "comparison",
    title: "Two kinds of startup",
    criterion: "Check",
    options: [
      {
        label: "Desktop app"
      },
      {
        label: "Background service"
      }
    ],
    rows: [
      {
        label: "Typical job",
        values: [
          "Provide a shortcut and menu in your session",
          "Run a component such as a speech server"
        ]
      },
      {
        label: "Where to look",
        values: [
          "Desktop startup list or compositor config",
          "The service manager named in its setup guide"
        ]
      },
      {
        label: "Evidence",
        values: [
          "One running app responds to the key",
          "The service answers a request"
        ]
      }
    ]
  },
  lead: "A speech server starts at boot. An hour later you sign in and press the dictation key. Who is supposed to notice your finger moving?",
  chapters: [
    {
      label: "The desktop",
      title: "Start the part you use",
      body: [
        "Launch your dictation app by hand first. Dictate “The studio is open” in a blank editor. Find the running app in your system monitor and note the main process name. If manual launch fails, resolve that before making it automatic.",
        {
          intro: "In Sensay for Linux 0.2.1, open Settings and enable “Start Sensay at login” on GNOME or KDE. That creates a file named com.advertumtech.Sensay.desktop in the user’s autostart directory, normally ~/.config/autostart. The",
          link: "https://www.freedesktop.org/specifications/autostart-spec/",
          label: "desktop autostart specification",
          outro: " describes the sign-in mechanism."
        },
        "If you moved an AppImage, inspect the Exec line in that file. An old path can leave the switch looking enabled. Turn the option off and back on from the copy in its final location."
      ]
    },
    {
      label: "Sway",
      title: "Check who reads the entry",
      body: [
        {
          intro: "A plain Sway session may rely on its own configuration. If you have no helper already starting desktop entries and the installed command sensay worked manually, add one line reading “exec sensay” without the quotation marks to your active Sway configuration. Use",
          link: "https://man.archlinux.org/man/extra/sway/sway.5.en",
          label: "exec",
          outro: " for startup. The exec_always variant also runs on reload."
        }
      ]
    },
    {
      label: "After login",
      title: "Count before opening",
      body: [
        "Save your work, quit the app and sign out. After signing back in, check your system monitor for that main process under your user. Zero copies suggests a launch failure. Two deserve a search for duplicate startup commands. One copy can hide two launch requests if the second hands off to the first.",
        {
          intro: "Try the studio sentence again. If it appears once but the menu is missing, investigate",
          storyId: "A109",
          label: "tray support"
        }
      ]
    }
  ],
  cta: [
    "Read the",
    "launch path.",
    "Compare the startup entry with the executable that worked by hand, especially after moving an AppImage."
  ],
  related: [
    "A104",
    "A113"
  ]
};
