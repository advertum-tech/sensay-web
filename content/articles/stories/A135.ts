import type { StorySource } from "./types";

export const story135: StorySource = {
  id: "A135",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Audio formats",
  headline: [
    "Does sample rate matter",
    "for dictated text?"
  ],
  summary: "Use a format your recognizer accepts. A higher recording rate may be converted before recognition. To test its effect, export one clip at two supported rates, hold the encoding and channels steady and compare the actual words.",
  cover: {
    type: "anatomy",
    title: "Two routes through the reference Whisper file loader",
    labels: [
      "Recorded source",
      "Export step",
      "Loader output"
    ],
    examples: [
      {
        label: "Original rate",
        parts: [
          "48 kHz mono",
          "48 kHz PCM WAV",
          "16 kHz mono"
        ]
      },
      {
        label: "Converted copy",
        parts: [
          "Same 48 kHz take",
          "16 kHz PCM WAV",
          "16 kHz mono"
        ]
      }
    ]
  },
  lead: "Two files can have the same letters at the end of their names and very different numbers in their properties. You have a WAV file at 48 kHz and another at 16 kHz. Which one should you send to a recognizer?",
  chapters: [
    {
      label: "Three settings",
      title: "Read the numbers in order",
      body: [
        "A sample rate of 48 kHz means 48,000 samples per second per channel. Encoding tells you how those samples are represented. For this comparison use 16-bit PCM, an uncompressed representation, in both WAV files. The 16 in 16-bit describes a different property from the 16 in 16 kHz.",
        {
          intro: "A recognizer can convert the signal again. For instance, the",
          link: "https://github.com/openai/whisper/blob/main/whisper/audio.py",
          label: "reference Whisper file loader",
          outro: " reads mono audio and resamples to 16 kHz by default. Both examples reach the same nominal rate there. Different conversion paths can still yield different samples. Other services have their own input requirements."
        }
      ]
    },
    {
      label: "The pair",
      title: "Export the same ten words twice",
      body: [
        {
          intro: "Start with a mono 48 kHz recording of “File the blue receipt behind the green return slip today.” Keep the original. In Audacity choose File → Export Audio and select WAV. Use",
          link: "https://manual.audacityteam.org/man/wav_export_options.html",
          label: "the WAV export options",
          outro: " for mono, 16-bit PCM and 48,000 Hz. Export again under another name with only the rate changed to 16,000 Hz."
        },
        "Transcribe both in the same file-capable tool, with the same language, model and options. Check “receipt” and “return slip.” If one file is rejected, you’ve found a compatibility limit. If both give the same words, there’s no accuracy gain on this line. If they differ, repeat the comparison before changing a workflow."
      ]
    },
    {
      label: "Live speech",
      title: "Know what the test covers",
      body: [
        "This experiment changes export rate after capture. It cannot tell you which rate your live desktop app requests from a microphone. If you have only live dictation, leave supported defaults in place and verify the actual words in your editor. Two fresh performances will differ in more than format."
      ]
    }
  ],
  cta: [
    "Inspect the",
    "two files.",
    "Open their properties side by side. Confirm that 48,000 and 16,000 differ while the channel count and bit depth match."
  ],
  related: [
    "A129",
    "A279"
  ]
};
