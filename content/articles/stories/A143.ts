import type { StorySource } from "./types";

export const story143: StorySource = {
  id: "A143",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Request timeouts",
  headline: [
    "Recover a dictation",
    "after a timeout"
  ],
  summary: "Check the draft and the status of the matching request before retrying. A timeout means the client didn’t get a timely reply. It leaves the server’s outcome uncertain. If the request has failed and usable audio remains, retry once where permitted.",
  cover: {
    type: "decision-tree",
    title: "A failed request with no usable transcript",
    question: "Is the matching audio still available?",
    yes: {
      label: "Retry once",
      detail: "Confirm the service and connection. Recover the result in a separate note."
    },
    no: {
      label: "Rebuild the gap",
      detail: "Keep surviving words and reconstruct only the missing part from your notes."
    }
  },
  lead: "Your packing list ends with “Take the tripod.” You also dictated a reminder about the spare plate. The spinner went away, the page stayed still and now you’re considering saying the whole thing again.",
  chapters: [
    {
      label: "Two clocks",
      title: "Check whether it really timed out",
      body: [
        "Save the list and check for the plate. In Sensay for Mac 0.3.1, open History from the menu bar and match the attempt by time and surrounding entries. Queued, Sending or Transcribing means there’s still work in progress. Give it time to finish.",
        "Sensay checks for automatic insertion within 15 seconds of releasing the key. A result ready later can appear in History alone. A five-second recording has a separate request timeout of 40 seconds, calculated as 30 seconds plus twice the recorded length. A disappearing spinner alone doesn’t establish a timeout.",
        "If you find text, copy it to a working note. A client timeout message tells you the attempt ended locally without a timely result. It can’t establish whether the service processed the audio."
      ]
    },
    {
      label: "The recording",
      title: "Recover a failed row",
      body: [
        "If there’s no text, hover over the matching failed entry. “Transcribe again” means the entry references audio. The file may still be missing. If several attempts look alike, don’t send an unidentified clip.",
        {
          intro: "Check that the",
          link: "https://www.sensay.app/facts",
          label: "selected speech service",
          outro: " may receive the recording again and is reachable. Click Transcribe again once. A successful retry updates History without pasting. If it fails, keep the error and any remaining recording. If no audio survives, reconstruct the spare-plate reminder from your packing notes."
        }
      ]
    },
    {
      label: "One list",
      title: "Start at the last matching item",
      body: [
        "Suppose the recovered text reads “Take the tripod. Pack the spare plate.” Recheck the list immediately before pasting. If the tripod is already there, add just “Pack the spare plate.” If both items are present, leave them alone."
      ]
    }
  ],
  cta: [
    "Count the",
    "tripods.",
    "Search the finished list for “tripod” and “plate.” Each should appear once, even if your recovery note contains both."
  ],
  related: [
    "A145",
    "A154"
  ]
};
