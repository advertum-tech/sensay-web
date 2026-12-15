import type { StorySource } from "./types";

export const story148: StorySource = {
  id: "A148",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Short recordings",
  headline: [
    "Can a dictation be",
    "too short to transcribe?"
  ],
  summary: "Yes. Sensay for Mac 0.3.1 skips captured audio shorter than 0.3 seconds before it creates a History entry. Try holding the shortcut through a complete phrase. A missing row on its own cannot tell you the duration.",
  cover: {
    type: "decision-tree",
    title: "Check the edges of a short take",
    question: "Did you hold the shortcut through the whole phrase?",
    yes: {
      label: "Find the take",
      detail: "Look for the matching History entry. If none appears, check a longer take too."
    },
    no: {
      label: "Try a longer hold",
      detail: "Start before speaking and release after the last sound. Check History again."
    }
  },
  lead: "You tap the key and say “Oak” for a wood sample. There’s no label in the document and nothing new in History. The relevant unit here is a fraction of a second. A word count won’t tell you what happened.",
  chapters: [
    {
      label: "One word",
      title: "Separate the press from the recording",
      body: [
        "The cutoff in this Mac version applies to the captured audio. A file lasting 0.2 seconds falls below it. A 0.4-second file clears that check, even if it contains very little useful speech. Passing the check cannot guarantee a transcript.",
        {
          intro: "Open a blank note. Hold the",
          link: "https://www.sensay.app/facts",
          label: "recording shortcut",
          outro: ", wait for recording to begin, say “Oak veneer on the top shelf” and release after “shelf.” Wait for the result, then look for that attempt in History."
        }
      ]
    },
    {
      label: "What survived?",
      title: "Use the longer take as a control",
      body: [
        "If the longer line works, try “Oak” again with a little room on either side while holding the key. If the short attempt now works, the timing is worth keeping. You still don’t know exactly how long the original clip was.",
        "If a matching row shows “No text returned,” that attempt got past the short-clip check. If even the longer attempt has no row, confirm the shortcut starts a recording and the microphone is available."
      ]
    }
  ],
  cta: [
    "Keep the",
    "label short.",
    "For a one-off label, type “Oak” or trim a successful longer draft. Check that the shelf description didn’t end up on the label."
  ],
  related: [
    "A045",
    "A138"
  ]
};
