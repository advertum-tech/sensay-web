import type { StorySource } from "./types";

export const story346: StorySource = {
  id: "A346",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Mac permissions",
  headline: [
    "Microphone and screen access",
    "in dictation apps"
  ],
  summary: "On a Mac, microphone access lets an app capture microphone sound. Screen recording access can expose visible content. Check each permission separately and try an ordinary sentence with screen capture off before deciding whether you need a feature that requests it.",
  cover: {
    type: "comparison",
    title: "Two Mac permissions",
    criterion: "Check",
    options: [
      {
        label: "Microphone"
      },
      {
        label: "Screen & System Audio Recording"
      }
    ],
    rows: [
      {
        label: "Source",
        values: [
          "Sound at the selected microphone",
          "Screen content and system audio, or system audio alone, depending on access"
        ]
      },
      {
        label: "Example",
        values: [
          "Your spoken sentence",
          "A name visible on a slide if screen capture is allowed"
        ]
      },
      {
        label: "Question",
        values: [
          "Does this app need to hear me?",
          "Which feature needs to see my display?"
        ]
      }
    ]
  },
  lead: "Imagine dictating an invitation with a guest list open beside it. You expected a prompt about sound. The next one mentions recording your screen. That list includes people whose names you never planned to say.",
  chapters: [
    {
      label: "Settings",
      title: "Identify the source of each request",
      body: [
        {
          intro: "Open Apple menu → System Settings → Privacy & Security. Select",
          link: "https://support.apple.com/en-us/guide/mac-help/mchla1b1e1fe/mac",
          label: "Microphone",
          outro: " and check the app name. Allow it only if you trust the app and intend to record speech."
        },
        {
          intro: "Return to Privacy & Security and look for",
          link: "https://support.apple.com/guide/mac-help/control-access-screen-system-audio-recording-mchld6aa7d23/mac",
          label: "Screen & System Audio Recording",
          outro: ". Apple distinguishes access to both screen and audio from system audio alone. Read the actual choice for your app. The permission tells you what’s allowed. Check the developer’s policy separately for storage."
        }
      ]
    },
    {
      label: "A small test",
      title: "Close the guest list first",
      body: [
        "Leave screen recording off. In an empty note, use an approved dictation tool to enter “Bring a folding chair.” Stop and check the result. If it works, you have evidence that this ordinary sentence can be entered without that permission in this setup.",
        {
          intro: "If no words arrive, look for a transcript in the app. A saved line and an empty note point toward an insertion problem. Check the cursor and the app’s instructions for",
          storyId: "A058",
          label: "Accessibility access on Mac",
          outro: " before considering a broader grant."
        },
        "If a feature specifically uses screenshots, read what gets captured and sent before enabling it. An app may also obtain text through other features. Check its documented handling of surrounding text separately."
      ]
    }
  ],
  cta: [
    "Read the",
    "second prompt.",
    "Write down the exact feature that would gain access to the guest list. Leave the switch off if you can’t identify a reason to grant it."
  ],
  related: [
    "A347",
    "A080"
  ]
};
