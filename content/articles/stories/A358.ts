import type { StorySource } from "./types";

export const story358: StorySource = {
  id: "A358",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Accuracy tests",
  headline: [
    "Test dictation accuracy",
    "on your own writing"
  ],
  summary: "Test dictation with three lines that contain a name, a number and a word that changes the job. In our small recording test, both recognizers kept “only” and both got “glaze” wrong. Read the verbs as carefully as the numbers.",
  cover: {
    type: "flowchart",
    title: "A small test you can run again",
    steps: [
      {
        label: "Reference",
        detail: "Save the intended words and mark the details that matter."
      },
      {
        label: "Attempts",
        detail: "Read each line into both apps under the same conditions."
      },
      {
        label: "Differences",
        detail: "Compare each raw result with what you actually said."
      },
      {
        label: "Repeat",
        detail: "Switch from A first to B first. Look for recurring errors."
      }
    ]
  },
  lead: "At a pottery studio, “glaze the outside only” is a perfectly ordinary instruction. Lose the last word and a student may glaze both sides. A paragraph from a newspaper might never give your tools that particular opportunity.",
  chapters: [
    {
      label: "Your sample",
      title: "Build a tiny answer key",
      body: [
        "Take three recent lines you can safely reuse. Include an ordinary sentence, one term you often correct and an instruction with a condition. Replace personal details. Write down exactly how you’ll read numbers and abbreviations. Decide in advance whether a spelling variant matters.",
        "Use the same mic, room, language and target field. Note any automatic rewriting. Read each line naturally into app A and then B. If you stumble, set that pair aside and repeat it for both. You’re comparing complete apps with separate readings, so variations in your delivery still count as a limitation."
      ]
    },
    {
      label: "The record",
      title: "Keep the first result",
      body: [
        {
          label: "One pair of attempts",
          template: "Intended words —\nEssential detail —\nApp order —\nApp A automatic rewriting —\nApp A before manual edits —\nApp B automatic rewriting —\nApp B before manual edits —\nMeaning changed in A or B? —\nCorrection needed —"
        },
        "“Glaze the outside only” and “Glaze the outside” differ by one missing word. Mark that as a change in scope. A missing final period can go in a separate punctuation column.",
        "Read the set again, B first. If the missing condition follows one app across both rounds, try a fresh instruction with “only.” If it follows whichever take came second, you haven’t isolated an app difference."
      ]
    },
    {
      label: "Studio results",
      title: "Two different ways to lose the glaze",
      body: [
        "On December 16, 2026, we rendered three English sentences with the Samantha voice on macOS 26.6.2 at 165 words per minute. We gave the same 16 kHz mono WAV files to two local recognizers on an M3 Pro, first in the order below and then in reverse. Each recognizer returned the same words on both passes.",
        {
          figure: {
            type: "comparison",
            title: "The three recordings and their unedited transcripts",
            criterion: "Reference",
            options: [{ label: "Whisper small Q5_1" }, { label: "Parakeet v3" }],
            rows: [
              { label: "Glaze the outside only.", values: ["Glace the outside only.", "Place the outside only."] },
              { label: "Give Maya fifteen blue bowls.", values: ["Give my you 15 blue bowls.", "Give Maya 15 blue bowls."] },
              {
                label: "Place the bisque on the top shelf.",
                values: ["Place the bisque on the top shelf.", "Place the bisque on the top shelf."],
              },
            ],
          },
        },
        "Imagine you’re handing out the bowls. Both outputs preserve the quantity, but only one still tells you who should get them. In the first line, a student following “Place” would have no instruction to apply glaze at all.",
        {
          intro: "For the",
          storyId: "A359",
          label: "word error rate",
          outro: ", we ignored case and punctuation and counted “15” and “fifteen” as the same word. Across 16 reference words, Whisper changed “Glaze” to “Glace” and “Maya” to “my you” for two substitutions and one insertion (3/16, or 18.75%). Parakeet made one substitution (1/16, or 6.25%). Replaying the same audio doesn’t give us 16 more independent words.",
        },
        {
          intro: "We used",
          link: "https://huggingface.co/ggerganov/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2 with multilingual small Q5_1 and English selected. For Parakeet TDT 0.6B v3 we used the Sensay local service with NeMo 2.5.0 on CPU. The results describe these files and settings. We didn’t compare the complete Sensay and Handy apps or record a person at work.",
        },
        {
          intro: "If your studio uses names in several languages, try the",
          storyId: "A048",
          label: "Spanish concert cues",
          outro: " with the names from your own roster.",
        },
      ],
    }
  ],
  cta: [
    "Bring one",
    "real line.",
    "Choose the sentence you corrected twice last week. Save the original wording before you make the next attempt."
  ],
  related: [
    "A360",
    "A175"
  ]
};
