import type { StorySource } from "./types";

export const story279: StorySource = {
  id: "A279",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "WAV audio",
  headline: [
    "Check a WAV recording",
    "before transcription"
  ],
  summary: "Inspect the WAV’s codec, sample rate, channel count and size before choosing a transcription tool. If the original fits, use it. If the tool needs a different input, make a working copy and keep the original channels available.",
  cover: {
    type: "mind-map",
    title: "What is inside the file?",
    topic: "WAV recording",
    branches: [
      {
        label: "Encoding",
        detail: "Check codec and bit depth. WAV alone doesn’t identify them."
      },
      {
        label: "Rate",
        detail: "Compare the sample rate in Hz with the input requirement."
      },
      {
        label: "Channels",
        detail: "Listen to left and right before mixing them."
      },
      {
        label: "Size",
        detail: "Check bytes and duration against the actual service limits."
      }
    ]
  },
  lead: "An hour of two-channel audio can take nearly 700 megabytes even when the room was quiet. For uncompressed PCM, silence takes up the same space as a busy conversation of the same length.",
  chapters: [
    {
      label: "Your file",
      title: "Read the numbers",
      body: [
        {
          intro: "Use the file information in your audio editor or run this command with",
          link: "https://ffmpeg.org/ffmpeg.html",
          label: "FFmpeg’s tools",
          outro: " installed. You can inspect the original directly with ffprobe. Replace interview.wav inside the quotes with your filename, keeping the quotes for names like “yard sound.wav”."
        },
        {
          label: "Inspect the recording",
          template: "ffprobe -v error -select_streams a -show_streams -show_format \"interview.wav\""
        },
        "Read codec_name, sample_rate, channels and bits_per_sample under STREAM. Look for duration in seconds and size in bytes under FORMAT. For pcm_s16le, each sample uses two bytes per channel. At 48,000 samples a second, two channels and 3,600 seconds, the audio takes 48,000 × 2 × 2 × 3,600 bytes. That’s about 691 MB before headers. Check the actual size field too. The calculation doesn’t apply to compressed data."
      ]
    },
    {
      label: "The channels",
      title: "Who is speaking on each side?",
      body: [
        "Listen to each channel separately. If one microphone captured the guest and the other the interviewer, preserve both. If both carry the same speaker, a mono working copy may suit a tool configured for a single channel."
      ]
    },
    {
      label: "The transcript",
      title: "Use only the conversion you need",
      body: [
        {
          intro: "For a local",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " workflow, make a compatible copy with FFmpeg using the command below only after you’ve decided to mix the channels. Run the second line once the first succeeds. Here tiny.bin is the downloaded model and the recording is in English."
        },
        {
          label: "Prepare a new WAV and write text",
          template: "ffmpeg -i \"interview.wav\" -ar 16000 -ac 1 -c:a pcm_s16le mono-copy.wav\nwhisper-cli -m tiny.bin -l en -f mono-copy.wav -otxt -of wav-draft"
        },
        "Open wav-draft.txt and listen to a moment where the quieter person speaks. If their answer disappears, return to the separate channels before editing."
      ]
    }
  ],
  cta: [
    "Check the",
    "quiet answer.",
    "Find one word the quieter speaker said. Does the draft give you enough context to tell who answered?"
  ],
  related: [
    "A264",
    "A050"
  ]
};
