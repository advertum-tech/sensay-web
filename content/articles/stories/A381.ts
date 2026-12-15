import type { StorySource } from "./types";

export const story381: StorySource = {
  id: "A381",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Technical vocabulary",
  headline: [
    "Keep an English technical term",
    "in a sentence in another language"
  ],
  summary: "Dictate in the language of the sentence. Copy the exact English term from your team’s glossary, then compare the words immediately before and after it. An error in the term can swallow the next word too.",
  cover: {
    type: "anatomy",
    title: "An English term in a German note",
    labels: [
      "German sentence",
      "Spoken term",
      "Team spelling"
    ],
    examples: [
      {
        label: "One review",
        parts: [
          "Wir prüfen den … morgen.",
          "Pull request",
          "Pull Request"
        ]
      },
      {
        label: "Two reviews",
        parts: [
          "Wir prüfen beide … morgen.",
          "Pull requests",
          "Pull Requests"
        ]
      }
    ]
  },
  lead: "Suppose the team needs a review tomorrow. The English term takes up most of your attention. The German word that commits you to a day is a single word right at the end.",
  chapters: [
    {
      label: "The glossary",
      title: "Decide what counts as a match",
      body: [
        "For this example the project glossary uses “Pull Request” in German prose. It also lists “Pull Requests” for more than one. Your team may follow a different convention. Copy its actual entries into a reference note before recording.",
        "Using a recognizer that accepts German, say “Wir prüfen den Pull Request morgen.” Stop recording. The sentence means the review is tomorrow. Compare the transcript with the entire intended line."
      ]
    },
    {
      label: "The boundary",
      title: "Where did tomorrow go?",
      body: [
        {
          intro: "We ran a synthetic German reading by Anna through",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2, multilingual Tiny, with German selected. That file returned “Wir prüfen den Polrik Westnagen.” There’s no separate morgen left."
        },
        "Edited by hand, the line reads “Wir prüfen den Pull Request morgen.” Replace the damaged stretch through the end of the sentence. Pasting just the term over both strange words would lose tomorrow. Your app may give you a different boundary.",
        "For a repeated failure, dictate the German clause with a placeholder such as “Vorgang” and replace it with the verified term. Recheck that the article and verb still fit."
      ]
    }
  ],
  cta: [
    "Make it",
    "two reviews.",
    "Try “Wir prüfen beide Pull Requests morgen.” Check the plural s and the separate day at the end."
  ],
  related: [
    "A379",
    "A394"
  ]
};
