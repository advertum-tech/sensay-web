import type { StorySource } from "./types";

export const story392: StorySource = {
  id: "A392",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Arabic dictation",
  headline: [
    "Type Arabic by voice",
    "on a computer"
  ],
  summary: "In Google Docs on a supported desktop browser, select an Arabic variety in Tools → Voice typing. Check the recognized Arabic words first. Then set the paragraph direction to right-to-left and verify the number and Latin name again after copying.",
  cover: {
    type: "anatomy",
    title: "Check the whole line from right to left",
    labels: [
      "Full line (RTL)",
      "Latin name",
      "File count"
    ],
    examples: [
      {
        label: "A project",
        parts: [
          "⁧مشروع Atlas يضم 12 ملفًا⁩",
          "Atlas",
          "12"
        ]
      },
      {
        label: "A folder",
        parts: [
          "⁧مجلد Cedar يضم 8 ملفات⁩",
          "Cedar",
          "8"
        ]
      }
    ]
  },
  lead: "A file count can look as if it belongs to the project next door when you paste a line into a left-to-right document. Saying the whole line again may leave you with exactly the same problem.",
  chapters: [
    {
      label: "The words",
      title: "Start with an Arabic phrase",
      body: [
        {
          intro: "Open a document you can edit in current desktop Chrome. Choose",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: " and select the Arabic option that fits your speech, for example Arabic (Egypt). Click the microphone, allow access if prompted and say “⁧مشروع أطلس يضم اثني عشر ملفًا⁩”. Stop by clicking the mic again."
        },
        "The intended meaning is that the Atlas project contains twelve files. If the words say twenty instead, correct the amount. “اثني عشر” and “12” can express the same count. Use digits if the report requires them."
      ]
    },
    {
      label: "The name",
      title: "Keep a Latin label intact",
      body: [
        "Suppose the official project label is Atlas. Select the transliterated name أطلس and type Atlas in Latin characters. Your target line is “⁧مشروع Atlas يضم 12 ملفًا⁩”. Check the name against the project list rather than relying on automatic language switching."
      ]
    },
    {
      label: "The paragraph",
      title: "Change the direction and compare",
      body: [
        {
          intro: "Select the paragraph and use",
          link: "https://support.google.com/docs/answer/65166?hl=En",
          label: "Paragraph direction",
          outro: " on the Docs toolbar. Choose right-to-left. If the controls are hidden, enable the option to always show right-to-left controls in Google Docs home settings."
        },
        "Copy into the destination and check its paragraph direction too. Search for Atlas and 12 separately. If both are intact and changing direction restores the reading order, leave the words alone. If the count is wrong in both views, correct the text. Aligning the paragraph to the right only moves it on the page."
      ]
    }
  ],
  cta: [
    "Read the",
    "second entry.",
    "Try “⁧مجلد Cedar يضم 8 ملفات⁩”. After pasting, can you tell which folder contains eight files?"
  ],
  related: [
    "A044",
    "A160"
  ]
};
