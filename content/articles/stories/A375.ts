import type { StorySource } from "./types";

export const story375: StorySource = {
  id: "A375",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Downloads",
  headline: [
    "Can a small dictation app",
    "run recognition locally?"
  ],
  summary: "Installer size can’t tell you where your speech is processed. A small client could fetch model files later or send recordings to a server. Check the recognition mode you actually plan to use and where it runs.",
  cover: {
    type: "architecture",
    title: "One possible small download",
    from: {
      label: "Desktop client",
      detail: "Records a sentence and sends it for recognition.",
      icon: "desktop"
    },
    to: {
      label: "Remote service",
      detail: "Runs the speech model on another computer.",
      icon: "server"
    },
    request: "Audio for recognition",
    response: "Transcript"
  },
  lead: "“Only a few megabytes” answers a useful question when you’re on a slow connection. It won’t tell you whether you can dictate on the train home through a stretch with no signal.",
  chapters: [
    {
      label: "Two installs",
      title: "Follow the next download",
      body: [
        "Imagine two installers of identical size. One asks you to fetch a language model on first launch. The other asks you to sign in to a speech service. Those are clues. Either app could still offer several ways to process the same recording.",
        {
          figure: {
            type: "comparison",
            title: "What to confirm after installation",
            criterion: "Check",
            options: [
              {
                label: "Separate model download"
              },
              {
                label: "Server recognition"
              }
            ],
            rows: [
              {
                label: "Before first use",
                values: [
                  "Which files must finish downloading?",
                  "How do I reach the service?"
                ]
              },
              {
                label: "During a take",
                values: [
                  "Is the downloaded model selected and running here?",
                  "Which machine handles this request?"
                ]
              },
              {
                label: "Still unknown",
                values: [
                  "Whether other modes send audio away",
                  "Whether the server keeps the recording"
                ]
              }
            ]
          }
        },
        {
          intro: "With",
          link: "https://www.sensay.app/facts",
          label: "Sensay on Mac and Linux",
          outro: ", for example, Local takes a server address. The installer size won’t tell you whether you’ve set up that server on the laptop, on another computer or at all."
        }
      ]
    },
    {
      label: "Before the ride",
      title: "Try a brand-new sentence",
      body: [
        "Check the app’s documentation for on-device recognition. Complete the required setup, then disconnect from networks if you can safely do so. Dictate a new line into an offline note. Can you edit the full result before reconnecting?",
        "If it appears only after reconnecting, you can’t rely on that configuration for the journey. A successful offline trial establishes that the task worked that time. It can’t tell you what gets uploaded later."
      ]
    }
  ],
  cta: [
    "Check your",
    "packing list.",
    "List the installer, any additional model files and the computer that needs to be running. Put a question mark beside anything you haven’t verified."
  ],
  related: [
    "A354",
    "A338"
  ]
};
