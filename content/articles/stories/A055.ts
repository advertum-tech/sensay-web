import type { StorySource } from "./types";

export const story055: StorySource = {
  id: "A055",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Speech tools",
  headline: [
    "Speech to text and text to speech",
    "with one sentence"
  ],
  summary: "Speech to text turns your voice into editable words. Text to speech reads written words aloud. On a Mac, try dictating a line with Sensay, edit one word and use the Mac’s speech feature to hear your revision.",
  cover: {
    type: "comparison",
    title: "An invitation on a Mac",
    criterion: "Check",
    options: [
      {
        label: "Speech to text"
      },
      {
        label: "Text to speech"
      }
    ],
    rows: [
      {
        label: "Input",
        values: [
          "Say “Meet me by the fountain.”",
          "After a manual edit, select “Meet me by the statue.”"
        ]
      },
      {
        label: "Tool",
        values: [
          "Sensay dictation",
          "Mac Start Speaking"
        ]
      },
      {
        label: "Output",
        values: [
          "Editable words ending in “fountain”",
          "A voice saying “statue”"
        ]
      }
    ]
  },
  lead: "The group has changed its meeting place. You’d like to hear the invitation once before sending it. Playing your original recording would send you straight back to the fountain.",
  chapters: [
    {
      label: "Voice in",
      title: "Write the invitation",
      body: [
        {
          intro: "On a supported Mac with",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " set up, click in a blank note. Hold your recording shortcut, say “Meet me by the fountain” and release. Hosted recognition needs a network connection. Wait until the words appear and check the last word."
        },
        {
          intro: "If you prefer the built-in option, use",
          storyId: "A004",
          label: "Mac Dictation",
          outro: " for this step. With either tool, stop dictation before playing anything aloud. Select “fountain” and type “statue” in its place."
        }
      ]
    },
    {
      label: "Voice out",
      title: "Listen to the selected words",
      body: [
        "Select the entire revised sentence. In an app with the Speech submenu, choose Edit → Speech → Start Speaking. Listen for “statue.” The Mac is reading the current selection. You never had to say that word.",
        {
          intro: "If that menu is missing, follow",
          link: "https://support.apple.com/en-us/guide/mac-help/mh27448/mac",
          label: "Apple’s instructions for speaking a selection",
          outro: ". On Macs with Read & Speak under System Settings → Accessibility, enable Speak selection and use the shortcut shown there. Select the sentence first so the Mac knows which text to read."
        },
        "If you hear “fountain,” check whether you selected the original draft or played an old recording. The editable sentence and the voice reading it come from separate steps."
      ]
    }
  ],
  cta: [
    "Change the",
    "landmark again.",
    "Type “clock” in place of “statue” and play only the selected sentence with dictation off."
  ],
  related: [
    "A323",
    "A331"
  ]
};
