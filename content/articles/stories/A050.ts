import type { StorySource } from "./types";

export const story050: StorySource = {
  id: "A050",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Audio files",
  headline: [
    "Transcribe an audio file",
    "on your computer"
  ],
  summary: "If you can upload the recording, Word for the web can turn a supported audio file into editable text with a suitable Microsoft 365 subscription. For a file that must stay on the computer, use a local transcription engine such as whisper.cpp.",
  cover: {
    type: "flowchart",
    title: "From recording to editable text",
    steps: [
      {
        label: "Inspect",
        detail: "Check the format and whether you may upload it."
      },
      {
        label: "Choose",
        detail: "Use an approved service or a local model."
      },
      {
        label: "Transcribe",
        detail: "Set the spoken language and run one file."
      },
      {
        label: "Listen",
        detail: "Check the opening minute, names and units."
      },
      {
        label: "Save",
        detail: "In Word, use Add all to document. For local output, open the TXT. Edit and save one line."
      }
    ]
  },
  lead: "The first minute of an interview mentions a loom, a room and a measurement of fifteen inches. If “loom” becomes “room” twice, it’s worth knowing before you spend an hour polishing the punctuation.",
  chapters: [
    {
      label: "The upload route",
      title: "Get the words into Word",
      body: [
        {
          intro: "Keep the original. Check the extension and play the first minute. For a recording you may store in OneDrive, sign into Microsoft 365 in Edge or Chrome and open a blank document. Under Home, open the Dictate menu and choose",
          link: "https://support.microsoft.com/en-us/word/transcribe-your-recordings",
          label: "Transcribe",
          outro: ". Word lists WAV, M4A, MP3 and MP4 for uploads."
        },
        "Choose the recording’s spoken language where offered. Select Upload audio, pick your file and keep the pane open. If you have the microphone for live dictation but no Transcribe option, verify subscription and organizational access. Playing the recording into the microphone is a poor substitute for importing the file."
      ]
    },
    {
      label: "The local route",
      title: "Make a text file instead",
      body: [
        {
          intro: "For an English 16 kHz mono PCM WAV and a downloaded model named tiny.bin, run",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " from the folder containing both. The example assumes whisper-cli is installed."
        },
        {
          label: "Transcribe an English WAV",
          template: "whisper-cli -m tiny.bin -l en -f interview.wav -otxt -of interview-draft"
        },
        {
          intro: "Open interview-draft.txt in a text editor. For other inputs, see the checks for",
          storyId: "A280",
          label: "a phone recorder’s M4A file",
          outro: " before converting your only copy."
        }
      ]
    },
    {
      label: "The first minute",
      title: "Listen with a pencil in hand",
      body: [
        "Follow the first minute line by line. Mark the first speaker change, the object and the unit. In Word, use a timestamp to replay a section, correct the text in the pane and select Add all to document. Review the audio link before sharing. Word keeps the recording in OneDrive’s Transcribed Files folder.",
        "Save a working copy. Correct “room” only where the speaker meant the machine. A global replacement would damage every sentence about the workshop."
      ]
    }
  ],
  cta: [
    "Find the",
    "measurement.",
    "Reopen the saved document and search for “inches”. Check that the number is fifteen and that you can edit it."
  ],
  related: [
    "A279",
    "A281"
  ]
};
