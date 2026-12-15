import type { StorySource } from "./types";

export const story379: StorySource = {
  id: "A379",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Russian and English",
  headline: [
    "Check the switch to English",
    "in Russian dictation"
  ],
  summary: "Start with Russian recognition for a Russian sentence. Compare the English product name with its published spelling and restore the Latin letters if necessary. Read the Russian text on both sides before copying the line into your message.",
  cover: {
    type: "before-after",
    title: "A Russian instruction naming Google Drive",
    before: {
      label: "Synthetic Russian reading, Whisper Tiny",
      text: "Откройте губыл драйф и выберите папку.",
      highlight: "губыл драйф"
    },
    after: {
      label: "Edited by hand from the product name",
      text: "Откройте Google Drive и выберите папку.",
      highlight: "Google Drive"
    }
  },
  lead: "The last half of the message says to choose a folder. The first half should tell a colleague where to look for one. “губыл драйф” leaves them with a decoding exercise.",
  chapters: [
    {
      label: "One take",
      title: "Keep the Russian sentence intact",
      body: [
        {
          intro: "In an editable Google document on desktop, open",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: " and choose Russian. Click the microphone, allow access if needed and say “Откройте Google Drive и выберите папку.” Click again to stop. The instruction means “Open Google Drive and select a folder.”"
        },
        {
          intro: "Look for the Russian verb Откройте and the following и. Between those two, you want the name exactly as it appears in the",
          link: "https://support.google.com/drive/answer/2375091?co=GENIE.Platform%3DDesktop&hl=en",
          label: "Google Drive guide"
        }
      ]
    },
    {
      label: "The repair",
      title: "Replace the whole sound-alike",
      body: [
        {
          intro: "Our example came from a separate file test with a synthetic Russian voice, Milena, and",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2, multilingual Tiny, language ru. That recording produced “Откройте губыл драйф и выберите папку.” The test covers one synthesized pronunciation. Your live Docs result may differ."
        },
        "Select both mistaken words and paste “Google Drive” from the reference. Keep a space on each side and between the two English words. If your draft already has the correct name, leave it alone. Read the whole line to make sure your colleague still has a second action to perform."
      ]
    }
  ],
  cta: [
    "Search for",
    "Google Drive.",
    "Find the Latin name in the finished message. Read on past the match to check that the folder instruction survived."
  ],
  related: [
    "A381",
    "A386"
  ]
};
