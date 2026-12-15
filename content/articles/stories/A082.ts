import type { StorySource } from "./types";

export const story082: StorySource = {
  id: "A082",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Windows startup",
  headline: [
    "Start a dictation app",
    "when you sign in to Windows"
  ],
  summary: "Look for a start-at-login option in the app, then check Settings → Apps → Startup in Windows 11. Use one launch method and verify it after signing out. Turning off startup leaves the app available to open by hand.",
  cover: {
    type: "flowchart",
    title: "Who opens the app in the morning?",
    steps: [
      {
        label: "In the app",
        detail: "Check for a login option. Record its state before making a change."
      },
      {
        label: "In Windows",
        detail: "Find the startup entry and set it to match your choice. Check for an extra shortcut if needed."
      },
      {
        label: "Next sign-in",
        detail: "Quit fully before signing out. Look for the usual controls before opening the app yourself."
      }
    ]
  },
  lead: "You close the settings window every afternoon. The microphone menu is back on the taskbar every morning. Did you leave something running or ask Windows to start it for you?",
  chapters: [
    {
      label: "One setting",
      title: "Find out which switches agree",
      body: [
        "In the app’s settings, look for an option to start when you sign in. If you want it to launch, enable that once. Open Start → Settings → Apps → Startup and check the matching entry. Set it to On if present. Some tools expose the same registration in both places.",
        "To stop automatic launches, reverse that choice. Switch off the option in the app and check that the Windows entry is off or gone. Save your drafts and choose the app’s Quit or Exit command if available."
      ]
    },
    {
      label: "Missing entry",
      title: "Inspect your Startup folder",
      body: [
        "If there’s no entry, press Windows key + R, enter shell:startup and press Enter. Look for a shortcut to your installed copy. If you created the shortcut and no longer want it, move it out of this folder. Leave shared or unfamiliar items for your administrator.",
        {
          intro: "If there’s no registration or shortcut and you want one, open shell:appsfolder the same way. Follow",
          link: "https://support.microsoft.com/en-us/windows/experience/startup-boot/configure-startup-applications-in-windows",
          label: "Microsoft’s Startup folder instructions",
          outro: " to drag the installed app into your user Startup folder as a shortcut."
        }
      ]
    },
    {
      label: "Verification",
      title: "Keep your hands off the launcher",
      body: [
        "Sign out and back in. Check for the app’s usual menu. Suppose you turned Startup off and the menu returned. If moving your old shortcut out and repeating the test stops the launch, you’ve identified a working launch route. If it persists on a managed PC, ask IT to check how the app starts."
      ]
    }
  ],
  cta: [
    "Try a",
    "manual morning.",
    "With startup off, verify that you can still open the app yourself and dictate your first calendar reminder."
  ],
  related: [
    "A096",
    "A084"
  ]
};
