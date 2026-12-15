import type { StorySource } from "./types";

export const story357: StorySource = {
  id: "A357",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Case notes",
  headline: [
    "Choosing dictation software",
    "for legal notes"
  ],
  summary: "Evaluate legal dictation with an invented case. Check whether a corrected surname and a specialist term survive a second take. Compare where the audio goes and what deletion covers before asking your firm to approve a tool.",
  cover: {
    type: "comparison",
    title: "A fictional file on a PC",
    criterion: "Check",
    options: [
      {
        label: "Handy with a local model"
      },
      {
        label: "Wispr Flow desktop"
      }
    ],
    rows: [
      {
        label: "Terms",
        values: [
          "Log errors before editing both takes.",
          "Log errors before and after adding terms."
        ]
      },
      {
        label: "Audio",
        values: [
          "Local history can contain recordings.",
          "Online processing. Check local and cloud settings."
        ]
      },
      {
        label: "Removal",
        values: [
          "Delete the test entry. Check saved items.",
          "Review device history and cloud copies separately."
        ]
      }
    ]
  },
  lead: "Suppose your file says “Valeo, clause 14.2, novation.” The draft reads “Vallejo, clause 142, innovation.” All three changes look plausible enough to miss on a busy afternoon.",
  chapters: [
    {
      label: "A sample file",
      title: "Read the same terms twice",
      body: [
        "Use a blank practice document on an approved test computer. Keep real records closed. Dictate “Valeo asked about novation under clause fourteen point two.” Before editing, log the three results under “Take 1” on a separate sheet. Mark Valeo, novation and 14.2 as correct or write down the error, including a missing decimal point. Then fix the note by hand.",
        {
          intro: "In",
          link: "https://docs.wisprflow.ai/articles/4052411709-teach-flow-your-words-with-the-dictionary",
          label: "Wispr Flow’s Dictionary",
          outro: ", try adding Valeo and novation. In Handy use the same local model for both takes and leave the document edits as your only correction. Say “Send Valeo the novation draft for clause fourteen point two.” Record the same three results under “Take 2” before correcting or deleting anything. Manual edits alone give you no evidence of learning."
        }
      ]
    },
    {
      label: "After saving",
      title: "Look for copies outside the document",
      body: [
        {
          intro: "",
          link: "https://handy.computer/privacy",
          label: "Handy’s privacy notice",
          outro: " describes recent audio and text held locally by default. Check whether the entry was marked as saved. Delete the practice entry, inspect history again and review retention settings. Local processing can still leave a recording on disk."
        },
        {
          intro: "Flow uses online recognition. Follow its",
          link: "https://docs.wisprflow.ai/articles/4465314211-Delete-transcripts-and-history-in-Wispr-Flow",
          label: "deletion guide",
          outro: " on the recording device. Check whether cloud storage is enabled and which copies a deletion covers. An empty history view alone cannot establish what a provider or a backup retains."
        }
      ]
    },
    {
      label: "The handoff",
      title: "What to send for review",
      body: [
        "Write down the desktop version, model, settings, repeated errors and the locations you checked. If audio must stay on the device, investigate Handy’s local path first. If your firm permits online processing and vocabulary entries save corrections, take the Flow results to the reviewer too.",
        "These product notes were checked December 15, 2026. Ask the person responsible for your firm’s records to resolve retention and approval questions before using client material."
      ]
    }
  ],
  cta: [
    "Check the",
    "second clause.",
    "Compare the two entries for 14.2 on your error sheet. Did the decimal survive both takes?"
  ],
  related: [
    "A170",
    "A370"
  ]
};
