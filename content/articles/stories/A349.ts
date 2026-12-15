import type { StorySource } from "./types";

export const story349: StorySource = {
  id: "A349",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Private backups",
  headline: [
    "Back up selected dictation history",
    "and test a private restore"
  ],
  summary: "For a few saved transcripts, copy the text you want into private files and keep a second copy on separate encrypted storage. Restore into an empty folder and compare the contents. This preserves the words you selected, without recreating app history or audio.",
  cover: {
    type: "flowchart",
    title: "Two transcripts worth keeping",
    steps: [
      {
        label: "Select the entries",
        detail: "Choose two completed text entries and note their dates."
      },
      {
        label: "Save privately",
        detail: "Save two named text files outside shared or synced folders."
      },
      {
        label: "Back up",
        detail: "Copy both to an encrypted drive you control and disconnect it safely."
      },
      {
        label: "Restore and compare",
        detail: "Reconnect, copy into an empty folder and check both texts against the originals."
      }
    ]
  },
  lead: "Imagine replacing your computer next week. There are hundreds of lines in your dictation history and exactly two you’d hate to lose. Both start with “Ideas for the garden.” Only one mentions a pear tree.",
  chapters: [
    {
      label: "Scope",
      title: "Choose what you need to recover",
      body: [
        "If you need searchable words, locate both entries and record their dates. If you need original audio, retry state or the full app timeline, check the vendor’s supported backup and restore procedure first. A text copy can’t supply those things.",
        {
          intro: "Check clipboard managers and cross-device copying first. For example,",
          link: "https://support.apple.com/guide/mac-help/copy-and-paste-between-devices-mchl70368996/mac",
          label: "Universal Clipboard",
          outro: " can make copied content available on another Apple device. If this path doesn’t meet your privacy needs, use an approved alternative before handling the real entries."
        },
        {
          intro: "On macOS or Linux,",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " lets you copy an available transcript from History. On Mac 0.3.1, open History from the menu bar, hover over a completed row and choose Copy the text. If copying is permitted, paste into a new private text document. Save each entry separately with the date and a distinguishing word."
        }
      ]
    },
    {
      label: "Storage",
      title: "Keep another copy off the computer",
      body: [
        "Suppose you now have 2026-06-08-pear.txt and 2026-06-09-pond.txt. Save them outside shared or automatically synced folders. Copy both to an already encrypted external drive you control. Keep the means to unlock it separately and securely.",
        {
          intro: "Check",
          link: "https://support.apple.com/guide/mac-help/protect-your-mac-information-with-encryption-mh40593/mac",
          label: "Apple’s guidance on removable storage encryption",
          outro: " for Mac. Confirm the backup opens, then eject the drive safely. Keep the originals in place."
        }
      ]
    },
    {
      label: "Recovery",
      title: "Use an empty folder",
      body: [
        "Reconnect and unlock the drive. Copy the files back into a new private folder called Restore test. Eject the drive and open only the restored copies. Compare each full text and date with its original. The June 8 file should mention the tree and June 9 the pond.",
        "Two readable files that both mention the tree would still be a failed restore. Correct the source selection and repeat before retiring the old computer."
      ]
    }
  ],
  cta: [
    "Start with",
    "a practice line.",
    "Back up a harmless sentence and recover it into a new folder. Read it with the backup drive disconnected."
  ],
  related: [
    "A337",
    "A146"
  ]
};
