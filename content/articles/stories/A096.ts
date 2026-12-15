import type { StorySource } from "./types";

export const story096: StorySource = {
  id: "A096",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Windows cleanup",
  headline: [
    "Uninstall a Windows dictation app",
    "and check what starts afterward"
  ],
  summary: "Uninstall the app through Windows 11, check Startup and any shortcut you added, then sign out and back in. Investigate a missing-file warning separately from a running copy. Review saved documents and vendor-documented data locations on their own.",
  cover: {
    type: "flowchart",
    title: "After removing a voice tool",
    steps: [
      {
        label: "Remove the installed app",
        detail: "Save needed work, quit and use Installed apps → Uninstall."
      },
      {
        label: "Check startup",
        detail: "Inspect the matching entry and any shortcut you installed. Sign out and back in."
      },
      {
        label: "Review local files",
        detail: "Check saved drafts and documented app data. Leave files of uncertain origin in place."
      }
    ]
  },
  lead: "Suppose the first thing you see at your next sign-in is an error naming the dictation program you just removed. It can take a working shortcut and a missing program to produce exactly that complaint.",
  chapters: [
    {
      label: "Removal",
      title: "Write down the installed name",
      body: [
        "Preserve any notes you’re allowed to keep. In the app, record the version and any storage location it shows. Quit the program. Under Start → Settings → Apps → Installed apps, find its exact name, select the three dots and choose Uninstall. Follow the prompts.",
        {
          intro: "If that entry is missing, check Control Panel → Programs → Programs and Features for a classic desktop program.",
          link: "https://support.microsoft.com/en-gb/windows/apps/uninstall-or-remove-apps-and-programs-in-windows",
          label: "Microsoft’s removal guide",
          outro: " covers both lists. A portable tool might have no uninstaller. Check its publisher’s instructions."
        }
      ]
    },
    {
      label: "First sign-in",
      title: "Read the warning literally",
      body: [
        "Under Settings → Apps → Startup, disable a remaining entry you can positively identify. Check your user folder with Windows key + R, shell:startup, Enter. Inspect the target in a shortcut’s Properties before moving a shortcut you created out of that folder.",
        {
          intro: "Save your work, sign out and sign back in. If a missing-file error remains, record the program name and check the",
          link: "https://support.microsoft.com/en-us/windows/experience/startup-boot/configure-startup-applications-in-windows",
          label: "startup troubleshooting steps",
          outro: ". If a working app opens, look for another installed copy. Avoid deleting files based on a similar name."
        }
      ]
    },
    {
      label: "Data",
      title: "Account for the draft too",
      body: [
        "Look in the folder where you saved your notes. For application data, compare the path you recorded with the publisher’s instructions for your build. In particular, keep the parent AppData folder intact. Without a verified path, ask support which files hold audio, history and settings before removing any."
      ]
    }
  ],
  cta: [
    "Check the",
    "next sign-in.",
    "Record which result you see before launching any app yourself — a working menu, a missing-file warning or neither."
  ],
  related: [
    "A082",
    "A074"
  ]
};
