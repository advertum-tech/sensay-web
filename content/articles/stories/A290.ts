import type { StorySource } from "./types";

export const story290: StorySource = {
  id: "A290",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Transcript timing",
  headline: [
    "Skip long silences",
    "and keep the original clock"
  ],
  summary: "Save the original recording. Export each stretch of speech separately and keep its start time from the original. To restore a timestamp, add the local time to that stretch’s original start, even after several pauses.",
  cover: {
    type: "flowchart",
    title: "Three excerpts from a nine-minute recording",
    steps: [
      {
        label: "Mark",
        detail: "Keep 00:00–01:00, 04:00–05:00 and 08:00–09:00."
      },
      {
        label: "Check",
        detail: "Listen through both proposed gaps and across all four cut points for quiet speech."
      },
      {
        label: "Transcribe",
        detail: "Keep the excerpts separate. Each local clock starts at zero."
      },
      {
        label: "Restore",
        detail: "In excerpt three, local 00:14 becomes original 08:14."
      }
    ]
  },
  lead: "An observer describes a bird, waits for it to come back, then whispers “There.” The next useful word is minutes away. You can shorten the processing copy, but the biologist will still open the nine-minute field recording.",
  chapters: [
    {
      label: "The gaps",
      title: "Decide what counts as silence",
      body: [
        "Listen through the proposed gaps and on both sides of their boundaries. A quiet voice or a call you need to label is a reason to keep that interval. If the duration of a pause matters, preserve it in the transcript even when you process only the speech.",
        "For this illustration, the gaps have already been checked. Use minutes and seconds throughout. The three files start exactly at the stated positions, with no automatic trimming.",
        {
          label: "Time map for the original field recording",
          template: "File A — source 00:00 to 01:00. Local 00:14 maps to 00:14.\nFile B — source 04:00 to 05:00. Local 00:14 maps to 04:14.\nFile C — source 08:00 to 09:00. Local 00:14 maps to 08:14.\nSkipped in the processing copy — 01:00 to 04:00 and 05:00 to 08:00."
        }
      ]
    },
    {
      label: "The return",
      title: "Don’t add a gap twice",
      body: [
        "The start of file C already accounts for both pauses. Adding six more minutes would land outside the recording. Keep the file letter with each local time until you have converted the entire transcript.",
        "For a phrase that crosses a cut, include the whole phrase in a longer excerpt and record its actual start. Recheck the map whenever you move a boundary."
      ]
    }
  ],
  cta: [
    "Find the",
    "last whisper.",
    "Seek to 08:14 on the original. If the sound you transcribed is missing, check the opening of file C against 08:00 before changing the transcript."
  ],
  related: [
    "A289",
    "A295"
  ]
};
