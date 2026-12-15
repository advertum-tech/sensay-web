import type { StorySource } from "./types";

export const story359: StorySource = {
  id: "A359",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Accuracy measures",
  headline: [
    "Word error rate for",
    "dictation users"
  ],
  summary: "Word error rate (WER) is the smallest total number of word substitutions, deletions and insertions needed to turn a reference into a transcript, divided by the reference word count. Three edits against ten words give 30% WER.",
  cover: {
    type: "anatomy",
    title: "Three edits in one sentence",
    labels: [
      "Substitution",
      "Deletion",
      "Insertion"
    ],
    examples: [
      {
        label: "Reference",
        parts: [
          "we sent the red parcel",
          "to your office",
          "on friday"
        ]
      },
      {
        label: "Transcript",
        parts: [
          "we sent the blue parcel",
          "to office",
          "early on friday"
        ]
      }
    ]
  },
  lead: "Could a transcript have a word error rate above 100%? Yes. Start with “come in” and get “please come in right now.” Three extra words divided by two reference words give 150%.",
  chapters: [
    {
      label: "Work it out",
      title: "Count the original words once",
      body: [
        "Take “we sent the red parcel to your office on friday” as the reference. There are ten words. Here we ignore capitalization and punctuation for both lines. Use the same rules throughout a comparison.",
        "Now read “we sent the blue parcel to office early on friday.” Line up the matching words. Red became blue, your disappeared and early appeared. That’s one substitution, one deletion and one insertion. The transcript happens to have ten words too.",
        {
          intro: "If early disappears from the transcript, two errors remain. Divide by the original ten, even though the new transcript has nine words. The score drops to 20%. For a larger set,",
          link: "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-custom-speech-evaluate-data",
          label: "Microsoft’s WER guide",
          outro: " explains the counts to combine across lines."
        }
      ]
    },
    {
      label: "What matters",
      title: "One word can outweigh three",
      body: [
        "Consider “do not ship” against “do ship.” Dropping a single word gives about 33% WER. Dropping “please” from “please ship today” gives the same rate. Only one of those omissions reverses the instruction."
      ]
    }
  ],
  cta: [
    "Score the",
    "short pair.",
    "Remove “right now” from the opening transcript. One extra word remains against two originals, so you should get 50%."
  ],
  related: [
    "A358",
    "A360"
  ]
};
