import type { StorySource } from "./types";

export const story394: StorySource = {
  id: "A394",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Chinese and English",
  headline: [
    "Check an English product name",
    "in Chinese dictation"
  ],
  summary: "Choose the intended Chinese writing system in a tool that offers it. Check the Latin product name and the Chinese characters immediately around it. Compare the same text in a second editor before changing a line that only looks wrong on screen.",
  cover: {
    type: "anatomy",
    title: "Two target lines for a station search",
    labels: [
      "Chinese sentence",
      "Product name",
      "Script boundaries"
    ],
    examples: [
      {
        label: "Simplified",
        parts: [
          "请在 Google Maps 中查找车站。",
          "Google Maps",
          "在 before Google and 中 after Maps"
        ]
      },
      {
        label: "Traditional",
        parts: [
          "請在 Google Maps 中查找車站。",
          "Google Maps",
          "在 before Google and 中 after Maps"
        ]
      }
    ]
  },
  lead: "You’ve checked every letter in Google Maps. In the first two characters of the instruction, a different problem may already be visible. Was the draft supposed to start with 请 or 請?",
  chapters: [
    {
      label: "The characters",
      title: "Check both ends of the line",
      body: [
        {
          intro: "In an editable Google document, use",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: " to select Chinese (Simplified) or Chinese (Traditional) for your trial. Start recording, ask the reader to look for the station in Google Maps using the sample sentence and stop."
        },
        {
          intro: "For the simplified copy, expect 请 near the start and 车站 at the end. For the traditional copy, look for 請 and 車站. Check the name against",
          link: "https://support.google.com/maps/answer/3092445?hl=en",
          label: "Google Maps",
          outro: ". Both targets here use a space on each side of the name as an editorial choice."
        }
      ]
    },
    {
      label: "The editor",
      title: "Separate the characters from the line wrap",
      body: [
        {
          intro: "We tried the simplified line with the synthetic Mandarin voice Tingting in",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2, multilingual Tiny, language zh. The file yielded “請在Google Maps 中查找車站” with traditional characters. A language code alone didn’t secure the writing system we wanted."
        },
        "Copy the draft as plain text into another editor. If the same characters are wrong there, restore them from the target line. If only the line break moves when you widen the window, leave the words alone. Check the final punctuation and spacing in the destination."
      ]
    }
  ],
  cta: [
    "Check two",
    "neighbors.",
    "Find the 在 before Google and the 中 after Maps. Then check the first character of 车站 or 車站 against your intended version."
  ],
  related: [
    "A381",
    "A379"
  ]
};
