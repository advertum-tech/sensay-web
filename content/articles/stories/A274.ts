import type { StorySource } from "./types";

export const story274: StorySource = {
  id: "A274",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Podcast editing",
  headline: [
    "Transcribe a two-person podcast",
    "from separate tracks"
  ],
  summary: "Align the host and guest on a shared sound, check a second shared sound near the end and identify the voices before transcription. Use the edited episode as the clock for anything you publish.",
  cover: {
    type: "flowchart",
    title: "Two recordings, one episode",
    steps: [
      {
        label: "Match",
        detail: "The opening count lands at 00:08 on the host file and 00:03 on the guest file."
      },
      {
        label: "Align",
        detail: "Keep the host fixed and move the guest five seconds later."
      },
      {
        label: "Check",
        detail: "A later count at host 28:08 should match guest 28:03 before shifting."
      },
      {
        label: "Label",
        detail: "Use the aligned voices to identify each turn. Recheck times against the final edit."
      }
    ]
  },
  lead: "The guest answers a question five seconds before the host asks it. Your transcription tool may have captured every word perfectly. Both files simply started at zero on different clocks.",
  chapters: [
    {
      label: "The anchor",
      title: "Use something both microphones caught",
      body: [
        "Work on copies. Find a shared slate or count recorded on both tracks at the same event. A real question and its reply make a poor sync point because a person takes time to answer.",
        {
          intro: "In Audacity, use the",
          link: "https://manual.audacityteam.org/man/audacity_tracks_and_clips.html",
          label: "clip handle",
          outro: " to move the guest recording five seconds later in this example. Play the count. If the voices drift apart toward the end, one shift is insufficient. Check the source files and use a verified reference mix before assigning times."
        }
      ]
    },
    {
      label: "The speakers",
      title: "Keep the interruption",
      body: [
        "Listen to each aligned track alone and note a line that identifies the voice. If the guest says “Only on Sundays” over the host’s question, keep that condition under the guest’s name. A combined transcript can easily attach it to the host.",
        "Use the aligned audio in your approved transcription tool. If you export individual tracks, retain the leading silence on the delayed one or carry its offset into the transcript."
      ]
    },
    {
      label: "The edit",
      title: "Check the release copy",
      body: [
        "Suppose the producer cuts a 20-second introduction. A line at 02:10 on the aligned timeline now lands at 01:50 if nothing else changed before it. Verify the line in the finished episode before translating captions."
      ]
    }
  ],
  cta: [
    "Check the",
    "second count.",
    "Change the guest’s later mark to 28:02. After the five-second shift it lands at 28:07. Resolve that one-second mismatch before publishing times."
  ],
  related: [
    "A291",
    "A294"
  ]
};
