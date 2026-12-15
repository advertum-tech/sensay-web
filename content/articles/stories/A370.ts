import type { StorySource } from "./types";

export const story370: StorySource = {
  id: "A370",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Recovery tools",
  headline: [
    "What makes a dictation",
    "history useful?"
  ],
  summary: "Test whether you can find the right attempt, recover its exact text and understand what deletion removes. A long list of timestamps is little help if you can’t distinguish two versions of the same sentence.",
  cover: {
    type: "mind-map",
    title: "Four tests for a history panel",
    topic: "A usable history",
    branches: [
      {
        label: "Find",
        detail: "Distinguish a correction from an earlier take."
      },
      {
        label: "Recover",
        detail: "Check whether the words or audio survived."
      },
      {
        label: "Copy",
        detail: "Verify the full text outside the app."
      },
      {
        label: "Remove",
        detail: "Read the deletion scope before touching a disposable entry."
      }
    ]
  },
  lead: "The latest take is a reminder to buy stamps. You need the corrected ribbon order, the one that says “wide.” Both versions start with the same few words. That’s a better test of a history panel than counting how many months it holds.",
  chapters: [
    {
      label: "Three throwaway takes",
      title: "Find the one that matters",
      body: [
        "Dictate three separate lines into a scratch note. “Use the narrow ribbon.” “Use the wide ribbon.” “Buy stamps.” Finish each take before the next. Keep the note as your reference.",
        "Open the app’s history and find the ribbon correction without relying on the clock alone. Copy it into an empty note and check for “wide.” If the panel truncates both lines, see whether you can open or copy the complete entries. Mark anything you can’t distinguish as uncertain."
      ]
    },
    {
      label: "Before you clear anything",
      title: "Read the action label",
      body: [
        "Look for the difference between copying words and retrying an audio recording. In Sensay for Mac 0.3.1, hover over a matching row. “Copy the text” retrieves completed text. “Transcribe again” can send the recording to the selected service. You don’t need a retry to copy a good result.",
        "Inspect the deletion control on the disposable stamps entry. This Mac version calls it “Delete, with the recording” and acts without another confirmation. Only try it if you’re willing to lose that test entry. A row disappearing here tells you nothing about a provider’s separate retention policy."
      ]
    }
  ],
  cta: [
    "Save the",
    "ribbon line.",
    "Close History and read the pasted sentence. Could you tie the right ribbon if the dictation app were unavailable?"
  ],
  related: [
    "A340",
    "A145"
  ]
};
