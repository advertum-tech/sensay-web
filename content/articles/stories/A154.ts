import type { StorySource } from "./types";

export const story154: StorySource = {
  id: "A154",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Back-to-back takes",
  headline: [
    "Can you start another dictation",
    "while the first is processing?"
  ],
  summary: "Sensay for Mac 0.3.1 can accept a new take after you release the key while an earlier one awaits recognition. It sends queued requests one at a time. Compare both results with the actual draft, since a late result can stay in History alone.",
  cover: {
    type: "flowchart",
    title: "An example where both results arrive in time",
    steps: [
      {
        label: "First take",
        detail: "Say “Wash the jar” and release the recording key."
      },
      {
        label: "Second take",
        detail: "While the first is processing, press again for “Dry the jar” and release."
      },
      {
        label: "First result",
        detail: "Watch for “Wash” to appear while the cursor stays put."
      },
      {
        label: "Second result",
        detail: "Look for “Dry” after “Wash,” then verify both entries in History."
      }
    ]
  },
  lead: "A jam recipe that starts with “Dry the jar” sounds a little abrupt. It makes sense if you can see the instruction that came before it. What if only the second sentence made it to the page?",
  chapters: [
    {
      label: "Two presses",
      title: "Leave the cursor alone",
      body: [
        "Use a blank practice document. Hold the shortcut, say “Wash the jar” and release. While the app is still waiting, make a separate recording of “Dry the jar.” Keep the same field active until both attempts have settled. Avoid typing a line break or moving the cursor between takes.",
        "If the first answer arrived before your second press, you tested two successive dictations. You still haven’t seen what happens with a wait. Try a longer first instruction when you have time."
      ]
    },
    {
      label: "Three orders",
      title: "Watch the words, then read the history",
      body: [
        "Write down which instruction you said first, which result you saw first and the final order on the page. Open History from the Sensay menu. Look for each phrase. A list sorted by recency can tell a different story from a running account of what appeared first.",
        "The app queues complete recordings for recognition and handles eligible pastes in turn. Each take has its own clock. If a result is ready more than 15 seconds after its key release, Sensay keeps it in History and skips the automatic paste."
      ]
    },
    {
      label: "The missing wash",
      title: "Two results and one insertion",
      body: [
        "Imagine the second take ends four seconds after the first. The first result is ready 16 seconds after its own release. The second is ready one second later, just 13 seconds after its release. The second can still reach the page even though the first missed its window.",
        "If the page contains just “Dry the jar,” copy the first instruction from History and put it before “Dry.” If either result failed, check its status before trying again."
      ]
    }
  ],
  cta: [
    "Read the",
    "recipe aloud.",
    "Look for one wash followed by one dry. If the order needs repair, edit the draft only after both requests finish."
  ],
  related: [
    "A141",
    "A143"
  ]
};
