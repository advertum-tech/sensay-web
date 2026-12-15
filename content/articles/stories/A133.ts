import type { StorySource } from "./types";

export const story133: StorySource = {
  id: "A133",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Interrupted audio",
  headline: [
    "When a mic comes unplugged",
    "mid-dictation"
  ],
  summary: "Stop the take normally and save the draft. Check the last inserted words, then look for the matching transcript or recording. You may have only the beginning. Reconnecting the mic cannot fill in speech that was never captured.",
  cover: {
    type: "decision-tree",
    title: "After the cable comes loose",
    question: "Did the app keep the unfinished recording?",
    yes: {
      label: "Keep the surviving part",
      detail: "Check its transcript or use a permitted retry, then identify the last intact phrase."
    },
    no: {
      label: "Look for surviving words",
      detail: "Check the draft and history for text before rebuilding the missing ending."
    }
  },
  lead: "“The parcel goes to the front desk unless…” You catch your foot on the headset cable. The rest of the sentence changes where the parcel should go.",
  chapters: [
    {
      label: "At the desk",
      title: "Finish the interrupted take",
      body: [
        "Release the recording key or use the app’s Stop control. Leave the draft in focus until any pending insertion settles. Save a copy and keep it unsent. Write down the condition you remember in a separate note before doing anything else.",
        "In Sensay for Linux 0.2.1, if the audio stream fails after recording starts, the recorder keeps the samples collected so far and tries to finish the file when you stop. If the stream never started or the file couldn’t be finished, you may get no usable recording. The app drops takes shorter than 0.3 seconds."
      ]
    },
    {
      label: "In History",
      title: "Find the last complete thought",
      body: [
        "Look for the attempt by time in History. Copy a surviving transcript into a working note. If there’s no text and you can identify the row, “Transcribe again” can use saved audio when available. Check that the current service may receive it first. A missing file can prevent the retry.",
        "If the recovered line ends at “front desk,” even the word “unless” was lost. Suppose you confirm the condition from the shipping instructions. Edited by hand, the line becomes “Leave the parcel at the front desk unless it’s closed. In that case, use the parcel locker.”",
        "With no usable audio, keep any existing words and reconstruct only what you can verify. If you can’t confirm the alternative destination, hold the message."
      ]
    }
  ],
  cta: [
    "Find the",
    "exception.",
    "Before resuming, read the recovered instruction as someone arriving after closing time. Can they find the locker in your text?"
  ],
  related: [
    "A134",
    "A145"
  ]
};
