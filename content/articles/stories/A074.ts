import type { StorySource } from "./types";

export const story074: StorySource = {
  id: "A074",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Mac cleanup",
  headline: [
    "Uninstall a Mac dictation app",
    "and review its local data"
  ],
  summary: "Save any dictations you need, quit the app and use its uninstaller if it has one. Otherwise move the app to Trash. Review its permissions and look for history and recordings only in locations verified for that app.",
  cover: {
    type: "flowchart",
    title: "Three places to check on a Mac",
    steps: [
      {
        label: "Applications",
        detail: "Save needed text and quit. Use the vendor’s uninstaller or move the app to Trash."
      },
      {
        label: "Privacy & Security",
        detail: "Review Microphone and Accessibility for that app."
      },
      {
        label: "Your Library",
        detail: "Inspect documented storage. Decide separately whether to keep the recordings."
      }
    ]
  },
  lead: "A small app in Applications can leave a much larger question behind. Where is the audio from the half hour you spent drafting a speech?",
  chapters: [
    {
      label: "Before removal",
      title: "Save the speech",
      body: [
        "Open the app’s history if available. Copy the finished speech into a document you intend to keep and read the last line there. Check any audio you need separately. Follow your organization’s retention rules for work material.",
        {
          intro: "Quit from the app menu. In Finder, open Applications and look for the app’s own removal tool. Follow it if present. Otherwise select the installed app and choose File → Move to Trash.",
          link: "https://support.apple.com/en-ie/102610",
          label: "Apple’s uninstall guide",
          outro: " distinguishes the app from documents you created. Review Trash before ever emptying it, since that affects other files too."
        }
      ]
    },
    {
      label: "Permissions",
      title: "Check the name beside the switch",
      body: [
        {
          intro: "Open System Settings → Privacy & Security. Review Microphone and, if the app used it,",
          link: "https://support.apple.com/en-kg/guide/mac-help/mh43185/27/mac/27",
          label: "Accessibility",
          outro: ". Turn off access for the retired copy if it’s still listed. If another installation with the same name is in use, identify it before changing anything."
        }
      ]
    },
    {
      label: "Local files",
      title: "Look inside your own Library",
      body: [
        {
          intro: "For Sensay for Mac 0.3.1, use Finder’s",
          link: "https://support.apple.com/en-gb/guide/mac-help/-mchlp1236/mac",
          label: "Go → Go to Folder",
          outro: " and enter ~/Library/Application Support/Sensay. The history database is history.sqlite. The audio folder holds local recordings. A missing folder means there’s nothing to inspect at this path."
        },
        "If you’re retiring the only copy and have permission to discard all that history and audio, you can move that specific Sensay folder to Trash after checking its contents. Leave the parent Application Support folder alone. For any other product, obtain its storage path from its publisher.",
        "This check covers the local history location. Backups, service copies and the speech you saved as a document have their own lifetimes."
      ]
    }
  ],
  cta: [
    "Locate the",
    "last line.",
    "Open the saved speech without the dictation app and read the ending before discarding any local history."
  ],
  related: [
    "A064",
    "A147"
  ]
};
