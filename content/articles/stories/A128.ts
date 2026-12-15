import type { StorySource } from "./types";

export const story128: StorySource = {
  id: "A128",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Noise reduction",
  headline: [
    "Does noise suppression",
    "help dictation?"
  ],
  summary: "A filter can reduce steady background noise and also remove quiet parts of speech. Apply it to a copy of one recording, then compare both the endings you hear and the words a recognizer returns. Keep the original.",
  cover: {
    type: "comparison",
    title: "One recording with a fan running",
    criterion: "Check",
    options: [
      {
        label: "Untreated copy"
      },
      {
        label: "Filtered copy"
      }
    ],
    rows: [
      {
        label: "Fan",
        values: [
          "Listen during the gap before speaking",
          "Is the gap quieter?"
        ]
      },
      {
        label: "Endings",
        values: [
          "Check the final sounds in “prints” and “cards”",
          "Can you still hear both plurals?"
        ]
      },
      {
        label: "Transcript",
        values: [
          "Save the words as returned",
          "Compare both plurals before accepting"
        ]
      }
    ]
  },
  lead: "“Send the prints with the cards.” Imagine hearing a soft hiss behind the sentence. Some of it belongs to the fan. A little of it belongs to the words.",
  chapters: [
    {
      label: "One take",
      title: "Listen to what the filter would discard",
      body: [
        "Record a few seconds of the fan alone followed by the sentence at your usual volume. Use your own voice and harmless material. Save the original, then open a working copy in Audacity.",
        {
          intro: "Select just the fan sound and use the Noise Reduction effect’s Get Noise Profile control. Select the full clip and reopen the effect. Choose Residue and Preview. If pieces of the words come through, try less reduction or sensitivity. The",
          link: "https://manual.audacityteam.org/man/noise_reduction.html",
          label: "Audacity manual",
          outro: " explains those controls and the artifacts they can introduce."
        },
        "Choose Reduce before applying the effect. Save the treated audio separately. Export both versions with the same format, rate and channel count.",
        {
          figure: {
            type: "flowchart",
            title: "One performance, two results",
            steps: [
              {
                label: "Record",
                detail: "Say the line about prints and cards once after a fan-only gap."
              },
              {
                label: "Filter a copy",
                detail: "Preview what gets removed and keep the original file."
              },
              {
                label: "Check both endings",
                detail: "Listen for the final sounds, then compare both transcripts."
              }
            ]
          }
        }
      ]
    },
    {
      label: "Two transcripts",
      title: "Which package would you send?",
      body: [
        "Use a speech tool that accepts files and is approved for the clip. Transcribe each version with the same model, language and settings. If the treated version loses the plural in “cards,” try a gentler setting. One card could mean a different order.",
        "If both versions preserve the words, choose for listening comfort or leave processing off. Recheck on another sentence before assuming the filter helps generally. A file experiment only tests that filter and that recognizer.",
        {
          intro: "With a live-only app such as",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", test your available microphone filter with two separate spoken takes. Differences in delivery are an extra variable. Sensay’s desktop dictation workflow uses live microphone input."
        }
      ]
    }
  ],
  cta: [
    "Listen to",
    "the residue.",
    "Preview the sound that would be removed from “prints.” If you can recognize the word, reduce the effect before exporting."
  ],
  related: [
    "A127",
    "A135"
  ]
};
