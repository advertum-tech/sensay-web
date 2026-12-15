import type { StorySource } from "./types";

export const story157: StorySource = {
  id: "A157",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Error messages",
  headline: [
    "Read a speech-to-text error",
    "without guessing"
  ],
  summary: "Keep the exact message and note when it appeared. A microphone permission warning calls for an access check. A timeout means no timely answer arrived. A server response code means something answered. Each calls for different evidence.",
  cover: {
    type: "mind-map",
    title: "What did the tool report?",
    topic: "Error clues",
    branches: [
      {
        label: "Access",
        detail: "Check which app needs microphone permission."
      },
      {
        label: "Connection",
        detail: "Check the selected service and whether it is reachable."
      },
      {
        label: "Response",
        detail: "Save the exact code or instruction and the time."
      },
      {
        label: "Words",
        detail: "A wrong word in a finished transcript needs a different check."
      }
    ]
  },
  lead: "“Nothing happened” fits three very different mornings. On one you never started recording. On another you watched a spinner. On the third a number flashed past. You can usually give support something more useful than a guess about the Wi-Fi.",
  chapters: [
    {
      label: "Before speech",
      title: "Name the app",
      body: [
        {
          intro: "If a message says the microphone is blocked, check access for the app you actually started. For",
          link: "https://support.apple.com/en-gb/guide/mac-help/mchla1b1e1fe/mac",
          label: "microphone access on a Mac",
          outro: ", look in System Settings, Privacy & Security, Microphone. Follow any workplace restrictions. If recording is allowed, try a short neutral line."
        }
      ]
    },
    {
      label: "After release",
      title: "Keep the exact wording",
      body: [
        "In Sensay for Mac 0.3.1, “The speech service did not answer in 40 s.” is a possible timeout for a five-second recording. Check the connection and the configured destination. A timeout alone cannot distinguish a network problem from a busy service.",
        "“The speech service answered with code 500.” gives you a different clue. Keep the number. If the message instead says the service is restarting, wait before trying again. A readable transcript with one misspelled name belongs in a recognition report."
      ]
    },
    {
      label: "The report",
      title: "Give someone a way to follow up",
      body: [
        "Include the app version, operating system, local time with time zone, last successful step, error and result of one permitted retest. Remove private addresses, credentials and dictated content before sharing."
      ]
    }
  ],
  cta: [
    "Write the",
    "first line.",
    "Try “On Mac, recording finished at 09:20 EET. The service returned code 500.” Replace the sample details with yours and add the version numbers."
  ],
  related: [
    "A138",
    "A058"
  ]
};
