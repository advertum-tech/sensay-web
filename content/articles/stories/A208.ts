import type { StorySource } from "./types";

export const story208: StorySource = {
  id: "A208",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Flashcards",
  headline: [
    "Turn a spoken explanation",
    "into a flashcard"
  ],
  summary: "Dictate the question and answer into separate fields. Check the answer against a source, then preview only the front. Remove any wording, title or visible hint that gives the answer away.",
  cover: {
    type: "before-after",
    title: "One fact checked against NASA’s Mercury page",
    before: {
      label: "A spoken explanation",
      text: "Mercury is closest to the Sun, but Venus is the hottest planet. Which planet is hottest?"
    },
    after: {
      label: "Edited by hand into two fields",
      text: "Front — Which planet in our solar system is hottest?\nBack — Venus."
    }
  },
  lead: "The first time you answer this question, you might feel very pleased with yourself. Then you notice that you’ve just read “Venus” a few words before the question mark.",
  chapters: [
    {
      label: "Two fields",
      title: "Start with the answer hidden",
      body: [
        "Open a practice card with separate front and back fields, or use two notes you can view independently. Place the cursor on the front and dictate “Which planet in our solar system is hottest?” Stop the recording before moving to the back.",
        {
          intro: "Enter “Venus” on the back. Check the answer against",
          link: "https://science.nasa.gov/mercury/facts/",
          label: "NASA’s Mercury facts",
          outro: ". The page distinguishes distance from temperature. Put that explanation and the source with the answer so they stay out of sight until you’re ready."
        },
        {
          label: "Front of the card",
          template: "Which planet in our solar system is hottest?"
        },
        {
          label: "Back of the card",
          template: "Venus.\nMercury is closest to the Sun. Venus has the higher surface temperature.\nSource — NASA, Mercury Facts, https://science.nasa.gov/mercury/facts/"
        }
      ]
    },
    {
      label: "The preview",
      title: "Read the card as a stranger",
      body: [
        "If your app displays a note title above the front, “Venus facts” spoils the test. Give the note a neutral title like “Planet temperatures.” Preview the card again with the answer hidden. Say your answer before you reveal the back.",
        "To test distance too, make a second card. If the first one asks two questions, it’s easy to count a half-remembered answer as a success."
      ]
    }
  ],
  cta: [
    "Ask about",
    "distance.",
    "Make a fresh front asking which planet is closest to the Sun. The back should now say Mercury."
  ],
  related: [
    "A199",
    "A209"
  ]
};
