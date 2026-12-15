import type { StorySource } from "./types";

export const story081: StorySource = {
  id: "A081",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Sensay for Windows",
  headline: [
    "Keep the microphone ready",
    "between short dictations"
  ],
  summary: "In Sensay for Windows 0.3.0, use Keep microphone ready to choose how long the mic stays open between takes. Choose Off to close it after each take. While it stays open, the next recording can include up to half a second before the shortcut.",
  cover: {
    type: "comparison",
    title: "What happens between two lines?",
    criterion: "Check",
    options: [
      {
        label: "Off"
      },
      {
        label: "A 10-second window"
      }
    ],
    rows: [
      {
        label: "After release",
        values: [
          "Sensay closes its mic. Another app may still use it.",
          "The mic stays open briefly. Windows can still show its icon."
        ]
      },
      {
        label: "Next line",
        values: [
          "Wait for microphone readiness before speaking.",
          "Within the window, the next clip can include the preceding half second."
        ]
      },
      {
        label: "After a long break",
        values: [
          "The mic needs to open again.",
          "After the window expires, the mic needs to open again."
        ]
      }
    ]
  },
  lead: "You’re labeling a box of cables. You say “Desk lamp,” release the keys and reach for another plug. The Windows microphone icon is still there. Should you start a new label or wait?",
  chapters: [
    {
      label: "The choice",
      title: "Set the interval before the next box",
      body: [
        "In Sensay settings, find Keep microphone ready. The Windows 0.3.0 version covered here offers Off, 10 seconds, 30 seconds by default, 60 seconds and Always. If the option is missing, check your version before assuming a timer is active.",
        {
          intro: "For back-to-back labels, try ten seconds. Use Off if you want to avoid including any audio from before the next press. Always keeps the mic open between takes. The",
          link: "https://support.microsoft.com/en-gb/windows/privacy/windows-camera-microphone-and-privacy",
          label: "Windows microphone indicator",
          outro: " tells you about microphone use. It cannot tell you what was sent for transcription."
        }
      ]
    },
    {
      label: "Three labels",
      title: "Compare a short and a long gap",
      body: [
        "Set Keep microphone ready to 10 seconds for this test. In a blank note, hold the configured shortcut, wait for the startup spinner to clear, say “Desk lamp” and release. Keep the note focused. For the next label, hold the shortcut again within ten seconds and say “Fan cable” when ready. Each label needs its own press.",
        "After releasing the second label, wait twenty seconds without recording. Check the icon before pressing any keys for a third label. If the icon persists, check which apps Windows reports as using the microphone and verify your setting. Press and hold again, wait for the mic, say “Reading light” and release. This third press opens the mic again if it closed. You can enable “Play a click when the microphone is ready” if you prefer an audible cue."
      ]
    }
  ],
  cta: [
    "Choose the",
    "gap.",
    "If you chat between labels, switch to Off. Wait for the ready cue and check the first word of the next label."
  ],
  related: [
    "A045",
    "A079"
  ]
};
