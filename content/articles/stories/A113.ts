import type { StorySource } from "./types";

export const story113: StorySource = {
  id: "A113",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Linux cleanup",
  headline: [
    "Remove a Linux dictation app",
    "and review its settings"
  ],
  summary: "Identify the installed copy before removing it. Use the package manager for a DEB or RPM and locate the actual file for an AppImage. Check login entries, desktop integration and user data separately, especially if another copy still runs.",
  cover: {
    type: "mind-map",
    title: "What to review after removing Sensay for Linux 0.2.1",
    topic: "Beyond the executable",
    branches: [
      {
        label: "Login",
        detail: "Check the user autostart entry or compositor command."
      },
      {
        label: "Desktop",
        detail: "Look for a user launcher and the Sensay GNOME extension."
      },
      {
        label: "Settings",
        detail: "Locate the app’s config.toml under your config directory."
      },
      {
        label: "History",
        detail: "Review the database and audio folder before discarding anything."
      }
    ]
  },
  lead: "The Downloads folder holds both a DEB and an AppImage. Deleting the newer download could leave the copy you actually used running at every login.",
  chapters: [
    {
      label: "Identify the copy",
      title: "Read the launcher first",
      body: [
        "Save any dictations you need and check the command in your desktop launcher or autostart entry. An absolute path ending in .AppImage points to a file you run directly. A packaged command may have a separate installation. Check your package database even if you found a download.",
        {
          intro: "On Debian or Ubuntu run dpkg-query -s sensay and look for “Status: install ok installed.” On a traditional Fedora installation use",
          link: "https://rpm.org/docs/6.0.x/man/rpm.8",
          label: "rpm -q sensay",
          outro: " and check the returned package version. If neither your launcher nor the appropriate database identifies the installed copy, stop and check its origin."
        }
      ]
    },
    {
      label: "Removal",
      title: "Use the matching method",
      body: [
        {
          intro: "Sensay 0.2.1 copies share a login entry. Read the Exec line in com.advertumtech.Sensay.desktop in your user autostart folder. Turn off Start Sensay at login only if that command launches the copy you’re removing. If the entry is missing, ambiguous or points to a copy you’re keeping, leave the setting alone. Quit the app. On a verified Debian or Ubuntu install, use",
          link: "https://manpages.debian.org/bookworm/apt/apt-get.8.en.html",
          label: "sudo apt-get remove sensay",
          outro: ". Review the proposed removals before confirming. Cancel if you see unexpected packages."
        },
        {
          intro: "For a verified Fedora RPM on a system using DNF5, use",
          link: "https://dnf5.readthedocs.io/en/latest/commands/remove.8.html",
          label: "sudo dnf5 remove sensay",
          outro: " with the same review. Repeat the original query to verify the installed status is gone. For an AppImage, move the identified file to Trash. A package and an AppImage can coexist."
        }
      ]
    },
    {
      label: "Your account",
      title: "Check what the next login will read",
      body: [
        "For Sensay 0.2.1 with default XDG paths, look for com.advertumtech.Sensay.desktop in ~/.config/autostart and ~/.local/share/applications. Remove only personal entries pointing to the retired copy. Check your own compositor startup command too.",
        "Review the sensay-pill@sensay.app extension in GNOME Extensions. Disable your user copy if it’s no longer needed. Ask an administrator to review any manually installed /etc/udev/rules.d/70-sensay.rules before changing shared device access.",
        "The settings file is ~/.config/sensay/config.toml. The history database and audio folder live under ~/.local/share/sensay. Substitute XDG_CONFIG_HOME and XDG_DATA_HOME respectively if customized. If no other copy needs them, move only the verified settings file and any data you intend to discard to Trash."
      ]
    }
  ],
  cta: [
    "Check the",
    "next login.",
    "Sign back in and verify the retired path no longer launches. If an icon remains, check which file its launcher names."
  ],
  related: [
    "A098",
    "A105"
  ]
};
