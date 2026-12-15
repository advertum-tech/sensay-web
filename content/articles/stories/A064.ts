import type { StorySource } from "./types";

export const story064: StorySource = {
  id: "A064",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Mac startup",
  headline: [
    "Start a dictation app",
    "when you log in to your Mac"
  ],
  summary: "Enable the app’s login option or add the installed app under General → Login Items & Extensions in System Settings. To verify the change, quit the app and log out with window reopening turned off. Check for the app before launching anything yourself.",
  cover: {
    type: "comparison",
    title: "Why an app might come back",
    criterion: "Check",
    options: [
      {
        label: "Open at Login"
      },
      {
        label: "Reopen windows"
      }
    ],
    rows: [
      {
        label: "What you choose",
        values: [
          "A specific app to launch",
          "Whether to restore the previous session"
        ]
      },
      {
        label: "Quit before logout",
        values: [
          "An enabled item can still start",
          "A closed app has no open window to restore"
        ]
      },
      {
        label: "How to test",
        values: [
          "Look for the app on a fresh login",
          "Clear the reopen option during logout"
        ]
      }
    ]
  },
  lead: "Monday morning the microphone menu is waiting for you. Tuesday it’s gone. On Monday you’d left the app running overnight. On Tuesday you’d quit it to install an update.",
  chapters: [
    {
      label: "Registration",
      title: "Pick one switch",
      body: [
        "Use the installed copy you plan to keep. In Sensay for Mac 0.3.1, open Settings and check “Start Sensay at login.” The switch appears when you run the copy in Applications. If you’re still running from the disk image, quit and open the installed copy first.",
        {
          intro: "For an app without its own switch, open System Settings → General → Login Items & Extensions. Under Open at Login, click the add button and select the app. You may need an administrator. See",
          link: "https://support.apple.com/en-gb/guide/mac-help/mtusr003/mac",
          label: "Apple’s login item controls",
          outro: " for the corresponding remove button."
        }
      ]
    },
    {
      label: "A clean login",
      title: "Leave nothing to restore",
      body: [
        "Save your documents and quit the dictation app completely. Choose Log Out from the Apple menu. In the confirmation dialog, clear “Reopen windows when logging back in.” This affects other windows too. You can restore your preference next time.",
        "After you log back in, look for the usual menu bar control even if no settings window appears. Open a blank note and try the app’s shortcut. If you can open its menu but the shortcut fails, the app already launched."
      ]
    },
    {
      label: "Turning it off",
      title: "Repeat Tuesday morning",
      body: [
        {
          intro: "Clear the app’s checkbox or select the login item you added and click the remove button. Repeat the same logout test. If it still launches, check for a second entry or a helper described by the vendor.",
          link: "https://support.apple.com/en-gb/102318",
          label: "Apple’s reopening guide",
          outro: " explains other ways an app can return."
        }
      ]
    }
  ],
  cta: [
    "Check the",
    "first minute.",
    "Leave the Dock icon alone after login. With automatic launch on, try opening Settings from the app’s menu. With it off, check that the menu stays absent until you launch the app yourself."
  ],
  related: [
    "A082",
    "A063"
  ]
};
