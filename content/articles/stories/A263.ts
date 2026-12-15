import type { StorySource } from "./types";

export const story263: StorySource = {
  id: "A263",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Interview transcripts",
  headline: [
    "Check speaker identification",
    "before naming interview guests"
  ],
  summary: "Let a transcription tool split an authorized interview into numbered voices. Match each voice to a confirmed introduction, then replay short replies and interruptions before assigning names. A number groups speech without establishing anyone’s identity.",
  cover: {
    type: "comparison",
    title: "Two voices and a missed handoff",
    criterion: "Check",
    options: [
      {
        label: "Automatic labels"
      },
      {
        label: "After listening · Edited by hand"
      }
    ],
    rows: [
      {
        label: "00:03",
        values: [
          "Speaker 1 — I’m Max, your host.",
          "Max — I’m Max, your host."
        ]
      },
      {
        label: "00:08",
        values: [
          "Speaker 2 — I’m Luz, the potter.",
          "Luz — I’m Luz, the potter."
        ]
      },
      {
        label: "08:20",
        values: [
          "Speaker 1 — Did you sign it? Yes.",
          "Max — Did you sign it?"
        ]
      },
      {
        label: "08:22",
        values: [
          "No new label",
          "Luz — Yes."
        ]
      }
    ]
  },
  lead: "A one-word “Yes” sits at the end of the interviewer’s question. Suppose the conversation is about a signature on a pot. Whoever gets that one word gets credit for the work.",
  chapters: [
    {
      label: "First pass",
      title: "Build a key from the introductions",
      body: [
        {
          intro: "For an interview cleared for Microsoft processing and OneDrive storage, open Word for the web with a supported Microsoft 365 account in Edge or Chrome. In a new document choose Home → Dictate menu →",
          link: "https://support.microsoft.com/en-us/word/transcribe-your-recordings",
          label: "Transcribe → Upload audio",
          outro: ". Select the recording and keep the pane open."
        },
        "Word labels detected speakers by number. Use the time links to play the introductions. In this example Max identifies himself at 00:03 and Luz at 00:08. Confirm their public names with the interview notes. Keep a copy with the original labels."
      ]
    },
    {
      label: "Short answers",
      title: "Look inside the paragraph",
      body: [
        "Replay from 08:18. Max asks “Did you sign it?” At 08:22 you hear the same voice that introduced herself as Luz. The machine grouped both parts under Speaker 1.",
        "Choose Add all to document and work on a duplicate of the text. Insert a paragraph before “Yes,” add 08:22 and label it Luz. Replace the other numbers as you verify them. Changing every Speaker 1 to Max in one operation would still leave Max answering his own question.",
        "If the reply is too quiet to match, use “Unidentified speaker, 08:22” and ask the participants. A question addressed to Luz is a clue, but someone else could have answered."
      ]
    }
  ],
  cta: [
    "Listen for",
    "one syllable.",
    "Find the shortest reply in your transcript. Start playback before the question ends and check where the speaker label belongs."
  ],
  related: [
    "A051",
    "A264"
  ]
};
