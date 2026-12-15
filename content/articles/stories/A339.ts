import type { StorySource } from "./types";

export const story339: StorySource = {
  id: "A339",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Comparing data flows",
  headline: [
    "Local or cloud dictation?",
    "What changes for your data"
  ],
  summary: "With on-device recognition, the model can process speech on your computer. With cloud recognition, a remote service receives audio. Compare what happens to the original recording, the transcript and the document separately. Moving recognition alone leaves other copies to check.",
  cover: {
    type: "comparison",
    title: "One shopping list, two recognition modes",
    criterion: "Check",
    options: [
      {
        label: "On this device"
      },
      {
        label: "Cloud service"
      }
    ],
    rows: [
      {
        label: "Recognition",
        values: [
          "A model runs on your computer.",
          "Audio travels to a provider for recognition."
        ]
      },
      {
        label: "Recording",
        values: [
          "Check local files and any later transfers.",
          "Check both local copies and provider retention."
        ]
      },
      {
        label: "Written words",
        values: [
          "Check history and note sync.",
          "Check provider records, history and note sync."
        ]
      }
    ]
  },
  lead: "You turn off cloud recognition, dictate “buy a birthday candle” and find the surprise on a shared tablet five minutes later. Did your new recognizer send the recording to someone else?",
  chapters: [
    {
      label: "Hold the destination still",
      title: "Account for the visible copy",
      body: [
        "Imagine the shopping list syncs with the household. Even if speech recognition happened entirely on the laptop, the notes app could still deliver the written reminder to the tablet. Seeing those words tells you that the text got there. It doesn’t tell you how the speech was processed.",
        "Try mapping the same note with hosted recognition. The service now receives audio to make the words. Find out what the provider retains, for how long and under which settings. The laptop might also keep its own history. Don’t fill in either answer from the other."
      ]
    },
    {
      label: "Change one thing",
      title: "Move the reminder",
      body: [
        "Keep the recognition mode fixed and put a harmless test line in a separate, unsynced document. You’ve removed the shared list from this example. You haven’t changed the speech service or its storage rules.",
        "If your concern is who reads the surprise, check sharing on the destination. If you also need the recording to stay on the computer, verify the recognition path and any later uploads. A setting labeled Local could still point to a server on another machine."
      ]
    }
  ],
  cta: [
    "Trace the",
    "birthday surprise.",
    "Find where you’d check for the audio, the app’s transcript and the final note. Which of those could change if you switched recognition modes?"
  ],
  related: [
    "A338",
    "A340"
  ]
};
