import type { StorySource } from "./types";

export const story292: StorySource = {
  id: "A292",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Audio archives",
  headline: [
    "Batch transcribe a folder",
    "and find missing results"
  ],
  summary: "List every source by its full relative path before processing. Give each a distinct output name, then compare the expected files with the actual exports. Retry only missing or unusable results in a fresh directory.",
  cover: {
    type: "flowchart",
    title: "Two interviews called take.wav",
    steps: [
      {
        label: "List the originals",
        detail: "North/take.wav and South/take.wav are different recordings."
      },
      {
        label: "Run the batch",
        detail: "Write North-take.txt and South-take.txt separately."
      },
      {
        label: "Compare by name",
        detail: "North-take.txt exists. South-take.txt is missing."
      },
      {
        label: "Retry one",
        detail: "Write South-take.txt under retry and confirm the speaker’s opening words."
      }
    ]
  },
  lead: "Suppose your field recorders both started at take.wav. You’ve ended up with two text files as expected, but one is an old copy called take-backup.txt. A count of two hides a missing interview.",
  chapters: [
    {
      label: "Manifest",
      title: "Assign names before running anything",
      body: [
        {
          intro: "Here’s a local example for Bash with",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " installed, whisper-cli on your path and a downloaded English-capable model named model.bin. Start in a private working folder with exactly two subfolders, North and South. Each contains one English recording called take.wav in 16 kHz mono 16-bit PCM format."
        },
        "List the matching paths with the command below. You should see North/take.wav and South/take.wav. Write first/North-take.txt and first/South-take.txt beside them as the expected exports. Check for other files in each folder. This batch covers exactly one take.wav per immediate subfolder. If your collection has other names, account for them separately before starting.",
        {
          label: "List inputs in Bash",
          template: "printf '%s\\n' */take.wav"
        },
        {
          label: "Run both interviews in Bash",
          template: "mkdir first && (\n  for src in */take.wav\n  do\n    site=${src%/*}\n    whisper-cli -m model.bin -l en -f \"$src\" -otxt -of \"first/$site-take\"\n  done\n)"
        },
        {
          intro: "The",
          link: "https://github.com/ggml-org/whisper.cpp/blob/master/examples/cli/README.md",
          label: "whisper-cli output options",
          outro: " add .txt to each chosen stem. If first already exists, mkdir fails and the loop skips the run. Use a fresh name in both places for another full batch."
        }
      ]
    },
    {
      label: "Reconciliation",
      title: "Compare each result with the list",
      body: [
        "Open first/North-take.txt and first/South-take.txt. Check for empty text, compare the opening words with each recording and verify the last audible sentence made it through. Mark each source complete, missing or needing review. An empty transcript might reflect a silent file.",
        "Suppose only South is missing because the file was unreadable. You’ve restored a working copy of that recording from backup. Leave North alone. Run this from the same working folder with a new retry directory.",
        {
          label: "Retry South only in Bash",
          template: "mkdir retry && whisper-cli -m model.bin -l en -f South/take.wav -otxt -of retry/South-take"
        },
        "Enter retry/South-take.txt against South in the list once its contents check out. If the second attempt fails, keep the error with that row. You can now distinguish an unresolved source from an extra export."
      ]
    }
  ],
  cta: [
    "Add an",
    "old backup.",
    "Put take-backup.txt on your sample list of exports. Does your comparison still flag the missing South-take.txt?"
  ],
  related: [
    "A267",
    "A050"
  ]
};
