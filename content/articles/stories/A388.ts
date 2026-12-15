import type { StorySource } from "./types";

export const story388: StorySource = {
  id: "A388",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "French email",
  headline: [
    "Check apostrophes and accents",
    "in French dictation"
  ],
  summary: "Check where short French words join the next word, then compare the accented letters with your intended wording. Read the corrected sentence for meaning. Restoring accents alone won’t fix a phrase the recognizer split into different words.",
  cover: {
    type: "before-after",
    title: "A message about a sample at reception",
    before: {
      label: "Practice draft",
      text: "J ai laisse l echantillon a l accueil."
    },
    after: {
      label: "Edited by hand from the intended message",
      text: "J’ai laissé l’échantillon à l’accueil."
    }
  },
  lead: "Someone is coming to collect a sample at reception. In a rough French draft, most of the letters are there. The small gaps where the apostrophes belong make it surprisingly hard to see which words need accents.",
  chapters: [
    {
      label: "The joins",
      title: "Read the sentence in three pieces",
      body: [
        "In a French-enabled dictation tool, say “J’ai laissé l’échantillon à l’accueil.” Stop before you edit. The message means “I left the sample at reception.” Compare it with the unaccented practice draft above.",
        {
          intro: "Start with J’ai, l’échantillon and l’accueil. Each",
          link: "https://vitrinelinguistique.oqlf.gouv.qc.ca/23349/la-ponctuation/autres-signes-graphiques/apostrophe",
          label: "apostrophe",
          outro: " marks an omitted vowel. Remove the spaces around it. Then check the last é of laissé, the first é of échantillon and the à before the location."
        },
        {
          label: "Short email, edited by hand",
          template: "Bonjour,\n\nJ’ai laissé l’échantillon à l’accueil.\n\nMerci,\nCamille"
        }
      ]
    },
    {
      label: "The meaning",
      title: "Locate the sample again",
      body: [
        {
          intro: "A separate test with the synthetic French voice Thomas and",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2, multilingual Tiny, language fr, returned “J'ai laisser les chantillon à la caille.” The à was there. The location was gone."
        },
        "If your result looks like that, select the damaged phrase and replace it from the intended message. Read the email as the person picking up the sample. Can you identify the object and the desk? Use the actual sender’s name before you send it."
      ]
    }
  ],
  cta: [
    "Count three",
    "apostrophes.",
    "Find the one before ai and both after l in the corrected sentence. Check the accent on the word that follows the second apostrophe."
  ],
  related: [
    "A389",
    "A326"
  ]
};
