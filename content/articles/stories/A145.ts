import type { StorySource } from "./types";

export const story145: StorySource = {
  id: "A145",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Saved recordings",
  headline: [
    "Retry a failed dictation",
    "without saying it again"
  ],
  summary: "In Sensay for Mac 0.3.1, open History and look for the failed attempt with saved audio. Check the current speech service, then use Transcribe again. A successful retry updates that row. Copy the text into your draft yourself.",
  cover: {
    type: "flowchart",
    title: "From a failed row to a draft",
    steps: [
      {
        label: "Find",
        detail: "Match time, status and nearby entries. If unsure, stop. Look for Transcribe again."
      },
      {
        label: "Check",
        detail: "Confirm the selected service may receive this audio."
      },
      {
        label: "Retry",
        detail: "Use Transcribe again once. Wait for the same row to update."
      },
      {
        label: "Transfer",
        detail: "Copy the result. Check the destination before pasting once."
      }
    ]
  },
  lead: "You remember the first half of a design idea perfectly. The second half came to you just as the train went into a tunnel. If the recording survived the failed request, there’s a better place to look than your memory.",
  chapters: [
    {
      label: "In History",
      title: "Find the right recording",
      body: [
        "Open History. Compare the day, time, error and nearby entries with what you remember. If two failed rows look identical and you cannot identify yours, stop. This view has no playback or duration to settle a tie. Save any useful text separately. Hover over the row and look for the circular arrow labeled “Transcribe again.”",
        "A queued row must wait its turn. The arrow indicates that the row references a recording. If the file is missing, the arrow can disappear when you try it. A text row by itself can’t recreate your voice. Copy any surviving text. Without text or a usable recording, write down what you remember."
      ]
    },
    {
      label: "Before sending",
      title: "Check where the recording will go",
      body: [
        {
          intro: "A retry uses the service selected when the request goes out. If you have switched services, confirm the destination is appropriate for this recording. Keep that setting stable while the request waits. With",
          link: "https://www.sensay.app/facts",
          label: "hosted recognition",
          outro: ", audio goes over the network. A configured local server must also be reachable."
        },
        "Once the connection is back and the destination is appropriate, choose Transcribe again once. Wait for the result in that row. If it fails again or shows “No text returned,” keep the message and any surviving recording. You have no new words to copy. Avoid starting a series of retries."
      ]
    }
  ],
  cta: [
    "Recover the",
    "second half.",
    "Use “Copy the text” on a successful result. Check what’s already in the draft, then paste only the missing words from a separate working copy."
  ],
  related: [
    "A146",
    "A157"
  ]
};
