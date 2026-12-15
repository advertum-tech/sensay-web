import type { StorySource } from "./types";

export const story090: StorySource = {
  id: "A090",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Windows privacy",
  headline: [
    "Can dictation appear",
    "in Windows clipboard history?"
  ],
  summary: "Yes, if your tool or a manual copy puts the words on the clipboard and Windows keeps the item in history. Try a harmless phrase with your usual insertion method and inspect Win + V before copying anything else. An empty result can’t rule out temporary clipboard use.",
  cover: {
    type: "flowchart",
    title: "One possible Windows 11 path",
    steps: [
      {
        label: "Dictate",
        detail: "A tool recognizes “Lime green envelope.”"
      },
      {
        label: "Insert by paste",
        detail: "The tool puts the text on the clipboard and pastes it."
      },
      {
        label: "Check eligibility",
        detail: "Clipboard history must be on and the item eligible."
      },
      {
        label: "Inspect Win + V",
        detail: "A matching entry shows the words reached history. A missing one leaves the route open."
      }
    ]
  },
  lead: "You open clipboard history to find a shipping address. Halfway down the list is a sentence you remember saying aloud. You don’t remember ever pressing Ctrl + C.",
  chapters: [
    {
      label: "Separate copies",
      title: "Where could that sentence have come from?",
      body: [
        "A dictation program might enter text directly, use the clipboard for a paste or ask you to copy the transcript. The resulting paragraph can look identical. An entry in Windows history is a separate copy from the document or a speech app’s own list.",
        {
          intro: "Windows also lets programs specify",
          link: "https://learn.microsoft.com/en-us/uwp/api/windows.applicationmodel.datatransfer.clipboardcontentoptions.isallowedinhistory",
          label: "whether clipboard content may enter history",
          outro: ". Something can pass through the clipboard without leaving an item you can later pick from the list."
        }
      ]
    },
    {
      label: "One test",
      title: "Keep your hands off Copy",
      body: [
        "Use a private screen. In Windows 11, open Settings → System → Clipboard. Check history and sync before the test. If history is off, leave it off unless you actually want to retain eligible items. There’s no need to change a managed setting.",
        "With history already on, open a blank note. Dictate a unique harmless phrase such as “Lime green envelope,” using your usual method. If it requires you to copy, record that fact. Once the words arrive, press Win + V and look without clicking an entry.",
        "If the phrase appears, you’ve demonstrated that this workflow left a copy. If you had to click Copy, you’ve tested that manual route. Repeat with a different phrase and automatic insertion alone if your tool offers it."
      ]
    },
    {
      label: "Cleanup",
      title: "Check the sync setting too",
      body: [
        {
          intro: "Follow",
          link: "https://support.microsoft.com/en-us/windows/apps/using-the-clipboard",
          label: "Microsoft’s clipboard instructions",
          outro: " to remove an individual practice entry with its three-dot menu → Delete. Pinned items can survive clearing history. Check whether text sync is enabled before using the workflow with private material."
        },
        "A clean list leaves separate questions about other clipboard managers, dictation history and saved drafts. Review each place you actually use."
      ]
    }
  ],
  cta: [
    "Distinguish two",
    "paths.",
    "Compare a phrase inserted automatically with a different one copied by hand. Label the results with the action that produced each."
  ],
  related: [
    "A345",
    "A349"
  ]
};
