import type { StorySource } from "./types";

export const story280: StorySource = {
  id: "A280",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Phone recordings",
  headline: [
    "When an M4A file",
    "needs conversion"
  ],
  summary: "Try the original M4A first if your transcription tool lists it and you can use that service. Convert a copy only when the tool needs a different audio format. A file that won’t play needs a separate check before conversion.",
  cover: {
    type: "decision-tree",
    title: "Start with the original",
    question: "Can the approved tool open this M4A and play the right recording?",
    yes: {
      label: "Keep it",
      detail: "Transcribe the original. Verify the last sentence against the recording."
    },
    no: {
      label: "Check the copy",
      detail: "Play it locally. Export again if incomplete. Convert a playable copy only if needed."
    }
  },
  lead: "A voice recorder says the note lasts eleven minutes. The copy on your laptop ends at minute eight. No change of file extension will recover the final three.",
  chapters: [
    {
      label: "The recording",
      title: "Compare both ends",
      body: [
        "Play the original on the phone and the transferred file on the desktop. Match the opening sound, duration and last sentence. If the end is missing, export the recording again and wait for the transfer to finish.",
        "M4A is a container. A service can list the extension yet reject a particular stream. Changing the name to .wav leaves the contents untouched."
      ]
    },
    {
      label: "The import",
      title: "Try a supported destination",
      body: [
        {
          intro: "For material approved for OneDrive,",
          link: "https://support.microsoft.com/en-us/word/transcribe-your-recordings",
          label: "Word for the web",
          outro: " in current Edge or Chrome accepts M4A through Home → Dictate → Transcribe on an eligible Microsoft 365 account. Select Upload audio, choose the original and let it finish. Follow the last timestamp, then use Add all to document to keep an editable draft."
        },
        "If a service refuses the file, check size limits, permissions and the error before changing formats. A plan limit will still apply to the converted copy."
      ]
    },
    {
      label: "The fallback",
      title: "Make one new file",
      body: [
        {
          intro: "When the source plays and your local tool needs a mono WAV, use",
          link: "https://ffmpeg.org/ffmpeg.html",
          label: "FFmpeg",
          outro: " in a folder with note.m4a and no file called note-copy.wav. For separate speaker channels, retain the original and avoid mixing until you know which channel you need."
        },
        {
          label: "Create a copy for a 16 kHz mono input",
          template: "ffmpeg -i note.m4a -vn -ac 1 -ar 16000 -c:a pcm_s16le note-copy.wav"
        },
        "Listen to the result. Import it into your approved tool, choose the language you heard and check the final words. A larger WAV cannot restore sound discarded during recording."
      ]
    }
  ],
  cta: [
    "Go to",
    "minute ten.",
    "For the eleven-minute example, compare the last complete sentence on the phone, in the desktop file and in your draft."
  ],
  related: [
    "A282",
    "A279"
  ]
};
