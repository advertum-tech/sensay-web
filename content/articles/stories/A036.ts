import type { StorySource } from "./types";

export const story036: StorySource = {
  id: "A036",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Desktop comparisons",
  headline: [
    "Superwhisper alternatives",
    "on Windows"
  ],
  summary: "For plain text on Windows 11, try Windows voice typing. For local speech recognition, compare Handy with the local models in Superwhisper. If you rely on a mode that rewrites speech, test the final wording separately before switching.",
  cover: {
    type: "comparison",
    title: "Two ways to capture a sentence on Windows",
    criterion: "Check",
    options: [
      {
        label: "Superwhisper for Windows"
      },
      {
        label: "Handy with a local model"
      }
    ],
    rows: [
      {
        label: "Control",
        values: [
          "Select a hold or tap gesture.",
          "Press the shortcut again to stop, or release it in push-to-talk mode."
        ]
      },
      {
        label: "Recognition",
        values: [
          "Local model choices depend on hardware.",
          "Download a model that fits your computer and language."
        ]
      },
      {
        label: "After speech",
        values: [
          "Check what the selected mode rewrites.",
          "Start with plain transcription. Verify any extra processing separately."
        ]
      }
    ]
  },
  lead: "“We could waive delivery if they order six.” A customer service rep dictates that as a private suggestion. Turning it into “We will waive delivery” would make a promise nobody approved.",
  chapters: [
    {
      label: "The dependency",
      title: "Which step would you miss?",
      body: [
        {
          intro: "As of December 14, 2026,",
          link: "https://superwhisper.com/voice-to-text-windows",
          label: "Superwhisper for Windows",
          outro: " describes local recognition options, a custom vocabulary and modes that format text for different apps. List the part you actually use. A microphone shortcut alone tells you very little about the resulting draft."
        },
        {
          intro: "If the main question is how to start and stop a note, compare",
          storyId: "A040",
          label: "Windows voice typing and held shortcuts",
          outro: ". For a note that has to stay on this PC, check where both recognition and any rewrite run. A local speech model only answers the first question.",
        },
        "For a short internal note on Windows 11, place the cursor in a blank document, press Win + H and wait for Listening. Say the suggestion and stop with the microphone button. This test needs a working mic and permission to use online recognition."
      ]
    },
    {
      label: "The comparison",
      title: "Try one sentence twice",
      body: [
        {
          intro: "For local recognition, follow",
          link: "https://handy.computer/docs",
          label: "Handy’s model setup",
          outro: ". Start with a supported language and plain transcription. Repeat the sentence in a fresh note. In Superwhisper, compare the mode you normally use in that same editor. Keep the two outputs side by side."
        },
        "Underline “could” and the condition about six in each copy. A polished sentence that loses either fails this task. If you usually work in a second app with different formatting, run that comparison there too."
      ]
    },
    {
      label: "The decision",
      title: "A good transcript may be enough",
      body: [
        "When the note goes to a colleague for a decision, preserving the condition can be the whole job. If you also expect a formatted customer reply, test that as a second deliverable. Check whether any extra processing uses a remote service before entering private details."
      ]
    }
  ],
  cta: [
    "Keep the",
    "condition.",
    "Read the two drafts as the customer. Could either be mistaken for an unconditional offer? Keep it out of the outbox until the wording is clear."
  ],
  related: [
    "A355",
    "A360"
  ]
};
