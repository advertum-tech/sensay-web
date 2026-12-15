import type { StorySource } from "./types";

export const story287: StorySource = {
  id: "A287",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Long recordings",
  headline: [
    "Transcribe a two-hour video",
    "into searchable chapters"
  ],
  summary: "Check the transcription service’s remaining allowance and file limits before uploading. Keep one clock for the full recording, add a heading at each topic change and test a search result against the original video. If you split the file, add each part’s start time to its local timestamps.",
  cover: {
    type: "flowchart",
    title: "Finding a test tile in a ceramics class",
    steps: [
      {
        label: "Check capacity",
        detail: "A two-hour video needs 120 minutes of processing allowance."
      },
      {
        label: "Transcribe",
        detail: "Keep timestamps on a single timeline or add the start of each part."
      },
      {
        label: "Index the topics",
        detail: "Under Glazing (01:04:00), find “test tile.” Save the file name and the match time, 01:04:20."
      },
      {
        label: "Verify the match",
        detail: "Open the full video at 01:04:20. The presenter should be holding up the tile."
      }
    ]
  },
  lead: "Imagine a two-hour ceramics class. You want the few seconds when the presenter turns a test tile over. A transcript with a hundred matches for “glaze” might still leave you watching most of the class.",
  chapters: [
    {
      label: "Capacity",
      title: "Check how much of the month is left",
      body: [
        {
          intro: "For an MP4 you can upload and store in OneDrive, try",
          link: "https://support.microsoft.com/en-us/word/transcribe-your-recordings",
          label: "Transcribe in Word for the web",
          outro: ". Microsoft lists 300 monthly uploaded minutes for a Microsoft 365 subscription and 30,000 with a Microsoft Copilot license, checked December 15, 2026. Confirm your own plan, available minutes and upload size limit."
        },
        "On a 300-minute allowance with 210 used, you’re 30 minutes short. Splitting won’t change that. Wait for more capacity or use an approved local tool. If only file size is a problem, export smaller continuous parts with their exact start times."
      ]
    },
    {
      label: "Index",
      title: "Keep the full clock in each heading",
      body: [
        "In Edge or Chrome, sign into an eligible Microsoft 365 account. Open a blank document, choose Home → Dictate menu → Transcribe → Upload audio and select the MP4. Keep the pane open. Use a fresh document for each part. Choose Add all to document after processing. Retain the timed transcript and add any missing time references from the pane.",
        "Read for topic changes. Put headings in a combined working copy and keep the words below each heading searchable. For a second part starting at 01:00:00, local 04:20 becomes 01:04:20. An uncut export already on the full clock needs no addition.",
        {
          label: "Chapter index with one transcript excerpt",
          template: "00:00:00 — Preparing the clay\n00:36:00 — Shaping the bowl\n01:04:00 — Glazing\n01:04:20 — Look at the back of this test tile.\n01:39:00 — Opening the kiln"
        }
      ]
    },
    {
      label: "Playback",
      title: "Try the link from outside the editor",
      body: [
        {
          intro: "Search for “test tile” and seek to 01:04:20 in the full video. For an identical cut already on YouTube, use",
          link: "https://support.google.com/youtube/answer/57741?hl=en",
          label: "Share → Start at",
          outro: ", enter that time, copy the link and put it beside the match. Open it again and watch for the tile. For a private local file, save the exact filename and time instead."
        },
        "If the link lands on a different scene, compare the intros and cuts. A link into the second upload at 04:20 also needs the right video identifier."
      ]
    }
  ],
  cta: [
    "Find the",
    "last chapter.",
    "In the two-part example, locate the kiln opening on the second file’s clock. It should start at 39 minutes."
  ],
  related: [
    "A267",
    "A289"
  ]
};
