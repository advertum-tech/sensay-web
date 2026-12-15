import type { StorySource } from "./types";

export const story297: StorySource = {
  id: "A297",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Video notes",
  headline: [
    "Transcription or OCR?",
    "Read a video twice"
  ],
  summary: "Transcription turns speech into text. Optical character recognition, or OCR, reads words in a picture. When a demonstration uses both, capture the spoken instruction and the exact screen label separately, then match them by time.",
  cover: {
    type: "comparison",
    title: "Two sources at the same second",
    criterion: "Check",
    options: [
      {
        label: "Audio transcription"
      },
      {
        label: "OCR on a paused frame"
      }
    ],
    rows: [
      {
        label: "Input",
        values: [
          "What the presenter says",
          "What the screen shows"
        ]
      },
      {
        label: "At 00:18",
        values: [
          "“Choose the second one.”",
          "Print current sheet"
        ]
      },
      {
        label: "Check",
        values: [
          "Replay the phrase.",
          "Check the highlighted row in the picture."
        ]
      }
    ]
  },
  lead: "Imagine writing a manual for a printer. The narrator is generous with “here”, “that one” and “as before”. A transcript can reproduce every syllable perfectly and leave you with no idea which button to press.",
  chapters: [
    {
      label: "Listen",
      title: "What disappears when you mute the video?",
      body: [
        "Play a short section with the screen covered. Write down what the presenter wants you to do. For a long demonstration, start with a timed transcript of the audio track. Mark any instruction that relies on an unseen gesture.",
        "At 00:18 we have “Choose the second one.” Save that as speech. Keep the presenter’s words intact for anyone preparing captions."
      ]
    },
    {
      label: "Look",
      title: "Find the row under the pointer",
      body: [
        {
          intro: "Pause just before the click. If you can select the original text directly, copy it. Otherwise take a clear frame. In a supported desktop version of",
          link: "https://support.microsoft.com/en-us/onenote/onenote-help-and-learning/copy-text-from-pictures-and-file-printouts-using-ocr-in-onenote",
          label: "OneNote",
          outro: ", insert the picture, right-click it and choose Copy Text from Picture when available. Paste the result beside the time."
        },
        "OCR may return every menu option. Check the pointer or highlight yourself. In our example the row reads “Print current sheet”. If the crop loses both the pointer and the highlight, the choice remains unresolved."
      ]
    },
    {
      label: "Write",
      title: "Decide which artifact you are making",
      body: [
        "For the manual, write “Choose Print current sheet.” For a verbatim transcript, keep “Choose the second one” and put the visible label in a separate screen note."
      ]
    }
  ],
  cta: [
    "Try the",
    "reordered menu.",
    "Imagine that Print current sheet moves to the top. Which version of the instruction would still send you to the right option?"
  ],
  related: [
    "A288",
    "A412"
  ]
};
