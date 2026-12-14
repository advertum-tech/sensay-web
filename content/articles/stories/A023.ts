import type { StorySource } from "./types";

export const story023: StorySource = {
  id: "A023",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Apple Notes",
  headline: [
    "Dictate into Apple Notes",
    "on your Mac"
  ],
  summary: "Open a new note in the intended folder and click in the body. With Mac Dictation on, use the shortcut in System Settings → Keyboard → Dictation. Speak, press Escape and check the text. Reopen the note to confirm where it was saved.",
  cover: {
    type: "flowchart",
    title: "A note you can find again",
    steps: [
      {
        label: "Folder",
        detail: "Choose the account and folder in the Notes sidebar. Create a new note."
      },
      {
        label: "Title",
        detail: "Type a memorable first line and press Return."
      },
      {
        label: "Body",
        detail: "With Apple Dictation enabled, start your shortcut in the body, speak and press Escape."
      },
      {
        label: "Reopen",
        detail: "Select another note and return to the original folder. Find the title and check the words."
      }
    ]
  },
  lead: "A gardener tells you the name of the pear tree you inherited. You have a minute to capture a sentence and perhaps five years before you need it again.",
  chapters: [
    {
      label: "The location",
      title: "Give the tree a permanent address",
      body: [
        "In Notes on your Mac, show the sidebar and choose an ordinary folder in the intended account. If the note is personal, avoid shared folders. Click New Note. Type “Pear tree by the gate” on the first line and press Return.",
        {
          intro: "",
          link: "https://support.apple.com/en-az/guide/notes/not9474646a9/mac",
          label: "Apple’s guide to creating notes",
          outro: " explains how the first line becomes the title and how changes are saved automatically. The title gives you something to search for even if dictation misspells the variety."
        }
      ]
    },
    {
      label: "The words",
      title: "Use the keyboard shortcut in the note",
      body: [
        {
          intro: "In System Settings → Keyboard, enable",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Dictation",
          outro: " if permitted and check its language and shortcut. Return to the second line of the note. Use that shortcut, wait until the mic is listening and say “The gardener called this variety Conference.” Press Escape to finish. With Voice Control active, use its Dictation mode instead."
        },
        {
          intro: "If you started",
          link: "https://support.apple.com/guide/notes/record-and-transcribe-audio-apdb5106e334/mac",
          label: "Record Audio",
          outro: " by mistake, click Pause and then Done. This leaves an audio attachment in the note. Return to the body and dictate the text. After checking it, Control-click the attachment and choose Delete only if you’re sure you won’t need the recording."
        }
      ]
    },
    {
      label: "The return",
      title: "Try tomorrow’s search today",
      body: [
        "Correct the spelling of Conference by hand. Select a different note, then reopen Pear tree by the gate from its folder. If it’s missing, check the selected account and search the title before creating another copy. This verifies the note on this Mac only."
      ]
    }
  ],
  cta: [
    "Find it",
    "by the gate.",
    "Search for the location without using the variety name. Check that you can still read and edit Conference."
  ],
  related: [
    "A004",
    "A030"
  ]
};
