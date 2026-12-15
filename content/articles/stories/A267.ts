import type { StorySource } from "./types";

export const story267: StorySource = {
  id: "A267",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Webinar archives",
  headline: [
    "Transcribe a webinar",
    "and keep the slides in context"
  ],
  summary: "Split a long webinar at a quiet handoff, keeping each part’s start time. Transcribe the speech, restore the original video clock and check who was speaking when each slide appeared. Label numbers read from the screen separately.",
  cover: {
    type: "flowchart",
    title: "A 90-minute webinar",
    steps: [
      {
        label: "Find the handoff",
        detail: "At 45:00 the host pauses before introducing the analyst."
      },
      {
        label: "Transcribe two parts",
        detail: "Use separate outputs for the first 45 minutes and the rest."
      },
      {
        label: "Restore the clock",
        detail: "Part two at 02:15 corresponds to 47:15 in the webinar."
      },
      {
        label: "Check the slide",
        detail: "Slide 12 shows 18 returns. The analyst gives the reason in speech."
      }
    ]
  },
  lead: "Suppose a presenter says “Those all came back because of the zip.” The slide shows 18 returns. Someone reading the transcript later has no idea whether “those” means three jackets or three hundred.",
  chapters: [
    {
      label: "Recording",
      title: "Mark the change of presenter",
      body: [
        "Keep the authorized original and final slide deck. In our 90-minute English example, the host pauses at 45:00 and then introduces the analyst, Bo. The MP4 has one continuous audio stream starting with the picture. If the handoff falls inside a word, move the cut to a nearby pause and record the actual time.",
        {
          intro: "For a local workflow, install",
          link: "https://ffmpeg.org/ffmpeg.html",
          label: "FFmpeg",
          outro: " and use a fresh folder with webinar.mp4. The first command makes a 45-minute WAV. The second keeps the remainder starting at minute 45."
        },
        {
          label: "Prepare two speech files",
          template: "ffmpeg -n -i webinar.mp4 -t 00:45:00 -vn -ac 1 -ar 16000 -c:a pcm_s16le opening.wav\nffmpeg -n -i webinar.mp4 -ss 00:45:00 -vn -ac 1 -ar 16000 -c:a pcm_s16le discussion.wav"
        }
      ]
    },
    {
      label: "Text",
      title: "Keep the two clocks visible",
      body: [
        {
          intro: "With",
          link: "https://github.com/ggml-org/whisper.cpp/blob/master/examples/cli/README.md",
          label: "whisper-cli",
          outro: " installed and an English-capable model saved as model.bin, create timed text files. Check the last sentence of opening.srt and the first of discussion.srt against the handoff."
        },
        {
          label: "Generate timed text for each part",
          template: "whisper-cli -m model.bin -l en -f opening.wav -osrt -of opening\nwhisper-cli -m model.bin -l en -f discussion.wav -osrt -of discussion"
        },
        "In a separate reading copy, keep the first part’s times. Add 45 minutes to every time from discussion.srt. At 02:15 in the second file, look at 47:15 in the original. Replay the introduction to identify Bo and check for a later speaker change."
      ]
    },
    {
      label: "Slides",
      title: "Give “those” a reference",
      body: [
        "At 47:15 the recorded slide reads “Jacket returns · 18.” The spoken explanation supplies the cause. Check the displayed slide against the deck. If the deck has a later revision, describe the version viewers saw and flag any discrepancy.",
        {
          label: "Archive excerpt · Edited by hand",
          template: "47:15 · Slide 12 on screen — Jacket returns · 18\n47:15 · Bo — Those all came back because of the zip."
        }
      ]
    }
  ],
  cta: [
    "Find the",
    "number eighteen.",
    "Read the archive excerpt with Bo’s line covered. Can you tell where the count came from and which claim still needs audio?"
  ],
  related: [
    "A287",
    "A292"
  ]
};
