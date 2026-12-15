import type { StorySource } from "./types";

export const story340: StorySource = {
  id: "A340",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Saved dictations",
  headline: [
    "Does dictation history mean",
    "the audio is still there?"
  ],
  summary: "A history entry can keep the words after the recording is gone. Check the app’s audio cleanup rules separately from its text history, and look for exceptions for unfinished takes. A local deletion tells you nothing about copies held by another service.",
  cover: {
    type: "comparison",
    title: "Sensay for Mac 0.3.1 after a completed take",
    criterion: "Check",
    options: [
      {
        label: "History text"
      },
      {
        label: "Recording on the Mac"
      }
    ],
    rows: [
      {
        label: "After seven days",
        values: [
          "Audio cleanup leaves the text in place.",
          "Eligible for cleanup once the entry is older than seven days."
        ]
      },
      {
        label: "After successful cleanup",
        values: [
          "The words can still be copied.",
          "The recording is gone from this entry."
        ]
      },
      {
        label: "Manual deletion",
        values: [
          "Removes the selected history entry.",
          "The app also tries to remove its file."
        ]
      }
    ]
  },
  lead: "On Monday you dictate a line for a puppet show. Nine days later you can still quote the line from History, but you want to hear the voice you gave the dragon. Those are two different requests.",
  chapters: [
    {
      label: "The clock",
      title: "When does the recording go?",
      body: [
        "In Sensay for Mac 0.3.1, a completed entry becomes eligible for audio cleanup when more than seven days have passed since the entry was created. Cleanup runs at launch and when the History window opens. It checks up to 5,000 entries per pass. The seven-day mark is a threshold, so don’t count on deletion at a particular minute.",
        "At exactly seven days the recording hasn’t crossed that threshold. At nine days, a successful cleanup of that entry removes the file and keeps the words. A failed or empty take falls outside this automatic rule. Its recording can remain available for another attempt."
      ]
    },
    {
      label: "The row",
      title: "Check without sending anything",
      body: [
        "Hover over a completed entry. “Transcribe again” means the row still points to a recording. The file itself could be missing. There’s no playback button on this row. Choosing a retry can send available audio to the selected speech service. If you only need the words, choose “Copy the text.”",
        "“Delete, with the recording” acts immediately in this version. Use it only if you intend to lose the row and its recording. The row disappearing doesn’t verify file removal or erase a line you pasted into a script."
      ]
    }
  ],
  cta: [
    "Keep the",
    "right thing.",
    "For a performance you want to hear again, make a separate recording you can keep. A saved script preserves the dragon’s words."
  ],
  related: [
    "A370",
    "A146"
  ]
};
