import type { StorySource } from "./types";

export const story281: StorySource = {
  id: "A281",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Video to text",
  headline: [
    "Extract speech from",
    "an MP4 video"
  ],
  summary: "For a transcript, use a tool that accepts MP4 directly. If you need a separate audio file or a particular language track, select the track with FFmpeg, transcribe it and check the times against the original video.",
  cover: {
    type: "flowchart",
    title: "Follow the voice you want",
    steps: [
      {
        label: "Listen",
        detail: "Identify the commentary track in the video player."
      },
      {
        label: "Extract",
        detail: "Map that stream to a new WAV file."
      },
      {
        label: "Transcribe",
        detail: "Choose the spoken language and keep timestamps."
      },
      {
        label: "Compare",
        detail: "Play the original around a late phrase and check both boundaries."
      }
    ]
  },
  lead: "The demonstrator finishes one instruction, folds an umbrella and speaks again. A transcription tool can get every word right and leave the first instruction on screen through the whole demonstration.",
  chapters: [
    {
      label: "The shortcut",
      title: "When the video can go straight in",
      body: [
        {
          intro: "For a single track you have permission to upload, try",
          link: "https://support.microsoft.com/en-us/word/transcribe-your-recordings",
          label: "Transcribe in Word for the web",
          outro: ". In current Edge or Chrome with a supported Microsoft 365 account, open Home → Dictate → Transcribe and choose Upload audio. Word stores the recording in OneDrive. If you need a specific track or must keep the file on your computer, use the local route below."
        }
      ]
    },
    {
      label: "The track",
      title: "Make a speech copy",
      body: [
        "With FFmpeg and ffprobe installed, put a copy called demo.mp4 in an empty working folder. Run the first command there. Count only the audio streams, starting at zero. The first number printed for a stream is its index across the whole file, which can include video.",
        {
          label: "Inspect, then extract the first audio stream",
          template: "ffprobe -v error -select_streams a -show_entries stream=index -of csv demo.mp4\nffmpeg -i demo.mp4 -map 0:a:0 -vn -ac 1 -ar 16000 -c:a pcm_s16le demo-speech.wav"
        },
        {
          intro: "Use",
          link: "https://ffmpeg.org/ffmpeg.html",
          label: "FFmpeg stream selection",
          outro: " to change 0:a:0 to 0:a:1 for the second audio stream. In a test MP4 with English and Russian voices, ffprobe listed audio indexes 1 and 2. Selecting 0:a:1 gave us the Russian introduction on the second track. Listen to the copy to confirm the language. This command makes mono audio. Keep separate speaker channels intact if you need to isolate voices."
        }
      ]
    },
    {
      label: "The clock",
      title: "Check the last word as well as the first",
      body: [
        {
          intro: "For local text with timing, use",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " with a downloaded model. From that folder run whisper-cli -m tiny.bin -l en -f demo-speech.wav -osrt -of demo-test for an English clip with the model saved as tiny.bin. Open demo-test.srt in a text editor."
        },
        "In a synthetic test with whisper.cpp 1.9.2 and multilingual Tiny, the first spoken clip lasted 1.37 seconds. Its subtitle stayed until 9.60 seconds. The words were accurate. The end time needed a hand edit. Compare a phrase near each end of your video. A late-starting track or a cut can shift the clock."
      ]
    }
  ],
  cta: [
    "Replay the",
    "quiet part.",
    "Pause halfway through the folding. If the first instruction is still on screen after it has served its purpose, shorten that cue."
  ],
  related: [
    "A284",
    "A050"
  ]
};
