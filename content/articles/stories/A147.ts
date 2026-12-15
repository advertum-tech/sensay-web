import type { StorySource } from "./types";

export const story147: StorySource = {
  id: "A147",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Mac privacy",
  headline: [
    "Delete Siri and Dictation",
    "history on a Mac"
  ],
  summary: "On macOS Tahoe 26, connect to the internet and open System Settings → Apple Intelligence & Siri or Siri. Choose Delete Siri & Dictation History and confirm only to delete the eligible requests together. This covers recordings and transcripts less than six months old tied to this Mac’s random identifier. Your saved documents and other apps’ histories are separate.",
  cover: {
    type: "comparison",
    title: "Where did the sentence go?",
    criterion: "Check",
    options: [
      {
        label: "Siri and Dictation requests"
      },
      {
        label: "Other copies"
      }
    ],
    rows: [
      {
        label: "Where to look",
        values: [
          "System Settings → Apple Intelligence & Siri or Siri.",
          "The document, its synced copies or another app’s history."
        ]
      },
      {
        label: "What the control covers",
        values: [
          "Recordings and transcripts under six months old tied to this Mac’s random identifier.",
          "Check each location separately. The Siri button does not clear them."
        ]
      },
      {
        label: "Future sharing",
        values: [
          "Review sharing preferences separately.",
          "Review each app’s retention settings."
        ]
      }
    ]
  },
  lead: "You dictated a shopping list on Friday. On Saturday you deleted request history. Opening the list on Sunday still shows the oranges. What did that button actually remove?",
  chapters: [
    {
      label: "The scope",
      title: "Check the date and the device",
      body: [
        {
          intro: "",
          link: "https://support.apple.com/en-nz/guide/mac-help/mchlf55961c0/26/mac/26",
          label: "Apple’s guide for macOS Tahoe 26",
          outro: " describes recordings and transcripts associated with a random identifier that are less than six months old. That boundary matters if you are trying to account for every copy of an old sentence. This is a device-specific request-history control."
        },
        "Write down which Mac you used and which app received the words. If it was a third-party dictation app, check that app’s own settings before assuming the request went through Apple Dictation."
      ]
    },
    {
      label: "The control",
      title: "Find it without deleting anything",
      body: [
        "Open System Settings on the Mac and select Apple Intelligence & Siri, or Siri if that’s the label you see. Locate Delete Siri & Dictation History. You can stop here if you only wanted to find the control. If the label is missing, check your macOS version against Apple’s guide.",
        "To proceed, connect to the internet, choose Delete Siri & Dictation History and confirm with Delete. This affects eligible requests together. You don’t select just the shopping list."
      ]
    },
    {
      label: "Afterward",
      title: "Look at what you saved",
      body: [
        "The deletion leaves your audio-sharing choice unchanged. Review that preference separately in Privacy & Security. Open the document where you dictated the list. Decide whether to retain the document and check any sync destination. A history entry inside a different transcription app needs its own review."
      ]
    }
  ],
  cta: [
    "Return to",
    "the setting.",
    "Reopen the Siri panel without confirming another deletion. Can you also point to the app that holds the shopping list?"
  ],
  related: [
    "A342",
    "A340"
  ]
};
