import type { StorySource } from "./types";

export const story289: StorySource = {
  id: "A289",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Audio editing",
  headline: [
    "Split a long recording",
    "without losing the join"
  ],
  summary: "Export overlapping sections from an unchanged recording and write down where each starts. Add the section start to each local timestamp. Replay the overlap against the original. Remove only duplicates caused by the overlap. Keep every repetition the speaker actually made.",
  cover: {
    type: "flowchart",
    title: "One sentence across two files",
    steps: [
      {
        label: "Locate",
        detail: "The sentence begins at 09:58 and ends at 10:03 in the original."
      },
      {
        label: "Overlap",
        detail: "Export A from 00:00 to 10:06 and B from 09:55 to 18:00."
      },
      {
        label: "Restore",
        detail: "In B the sentence starts at 00:03. Add 09:55 to get 09:58."
      },
      {
        label: "Join",
        detail: "Keep one complete sentence and check the next word against the original."
      }
    ]
  },
  lead: "Your draft reads “Bring the box with the blue lid with the blue lid.” The speaker might have repeated those words for emphasis. Or the same five seconds of audio just went through the transcriber twice.",
  chapters: [
    {
      label: "The cut",
      title: "Leave room under the limit",
      body: [
        "Suppose you have an 18-minute recording and a tool that accepts up to 11 minutes per file. Use the original player clock throughout. If your limit is in bytes, inspect the actual exports before uploading.",
        {
          intro: "Select the first section in an audio editor. In Audacity, choose File, then",
          link: "https://manual.audacityteam.org/man/file_export_dialog.html",
          label: "Export Audio",
          outro: " and export the current selection. Save a new file. Repeat from 09:55 for part B. Play the start of B to check that local zero matches the sound at 09:55 in the original."
        }
      ]
    },
    {
      label: "The overlap",
      title: "Use the sound as the tie-breaker",
      body: [
        "Transcribe both files with timestamps. The first 11 seconds of B also occur in A. In this example you can keep the whole sentence in A, then join B at the next spoken word after the sentence ends at local 00:08. A real pause might separate the two.",
        "If your draft contains two copies, check the original at 09:58 before deleting one. A genuine repetition belongs in a verbatim transcript."
      ]
    }
  ],
  cta: [
    "Place the",
    "next word.",
    "A new sentence starts at 00:12 in B. Add 09:55 and seek to 10:07 in the original. Do the words line up?"
  ],
  related: [
    "A290",
    "A278"
  ]
};
