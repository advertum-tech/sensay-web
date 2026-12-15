import type { StorySource } from "./types";

export const story228: StorySource = {
  id: "A228",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Debugging",
  headline: [
    "Should you read a stack trace",
    "aloud to an AI assistant?"
  ],
  summary: "Copy the exact error and the relevant frames after checking what you may share. Dictate the trigger, what you already tried and one question. Keep the trace and your interpretation separate.",
  cover: {
    type: "comparison",
    title: "Two sources for one prompt",
    criterion: "Check",
    options: [
      {
        label: "Say it"
      },
      {
        label: "Copy it"
      }
    ],
    rows: [
      {
        label: "Trigger",
        values: [
          "Opening an empty playlist fails.",
          "The failing test name, if relevant."
        ]
      },
      {
        label: "Failure",
        values: [
          "The list never appears.",
          "The exact exception and relevant frames in order."
        ]
      },
      {
        label: "Control",
        values: [
          "A list with one track opens.",
          "If this run fails too, label its trace separately, even if only the location differs."
        ]
      }
    ]
  },
  lead: "“I get that thing about undefined on line fifty.” Did you mean line 15, line 50 or the line with the number in the file name? A trace contains a lot of information that’s easier to move with a mouse.",
  chapters: [
    {
      label: "A small excerpt",
      title: "Preserve the call order",
      body: [
        "Suppose a playlist view fails. Make a shareable example using dummy data. In a private draft, keep the exception and the frames connecting your code to the failing operation. This invented excerpt shows the shape.",
        {
          label: "Example trace excerpt",
          template: "TypeError: Cannot read properties of undefined (reading 'title')\n    at renderTrack (track.js:50:12)\n    at openPlaylist (playlist.js:15:3)"
        },
        "Before using an approved assistant, inspect every line for private paths, credentials and data. Replace sensitive values with obvious placeholders where permitted. If you cannot share the excerpt, debug it locally."
      ]
    },
    {
      label: "Spoken context",
      title: "Add the comparison below the trace",
      body: [
        "Start a new line beneath the excerpt. Dictate “Opening an empty playlist fails. I tried one track and the list opened. What should I inspect at the call to renderTrack to tell which value is undefined?” Check the function name against the trace.",
        "If one track fails too, remove the success claim. Compare the first relevant frame from each run. A different location deserves its own labeled excerpt. Neither trace alone proves why the caller supplied that value."
      ]
    }
  ],
  cta: [
    "Follow the",
    "two frames.",
    "Point to the caller and the failing line in your draft. Correct any swapped numbers before sharing."
  ],
  related: [
    "A257",
    "A249"
  ]
};
