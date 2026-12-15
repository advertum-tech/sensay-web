import type { StorySource } from "./types";

export const story380: StorySource = {
  id: "A380",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Spanish and English",
  headline: [
    "Dictate a Spanish message",
    "with an English product name"
  ],
  summary: "Keep Spanish as the main speech language. Check the English name against the product, then verify the first Spanish words after it and the rest of the instruction. Repair either part separately if the language switch went wrong.",
  cover: {
    type: "before-after",
    title: "Two switches in one direction request",
    before: {
      label: "Illustrative draft",
      text: "Abre Google Maps and find the train station.",
      highlight: "and find the train station."
    },
    after: {
      label: "Edited by hand from the Spanish request",
      text: "Abre Google Maps y busca la estación de tren.",
      highlight: "y busca la estación de tren."
    }
  },
  lead: "The words “Google Maps” are perfect. It’s the next two words, “and find,” that tell you the message is no longer in Spanish.",
  chapters: [
    {
      label: "The trial",
      title: "Speak past the name",
      body: [
        {
          intro: "In a desktop Google document, open",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: ". Select the Spanish variety you use, start the microphone and say “Abre Google Maps y busca la estación de tren.” Stop with the microphone button. The request asks someone to open the map and find the train station."
        },
        {
          intro: "Compare the name with",
          link: "https://support.google.com/maps/answer/3092445?hl=en",
          label: "Google Maps",
          outro: ". Then read from the final s into “y busca.” If those words are English in your draft, keep the correct name and replace the rest from the Spanish request. Check the accent in estación as well."
        }
      ]
    },
    {
      label: "Another reading",
      title: "Try the same name near the end",
      body: [
        {
          intro: "The English ending above is a made-up editing exercise. In a separate file test, a synthetic Mexican Spanish reading by Paulina through",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2, multilingual Tiny, language es, preserved the entire sentence."
        },
        "We also tried “Busca el café en Google Maps antes de salir.” The output began with a lowercase b and kept “antes de salir.” That’s a capitalization edit. The switch back to Spanish worked for both clips."
      ]
    }
  ],
  cta: [
    "Check the",
    "order of events.",
    "Read the second line from “Maps” onward. Does it still ask the reader to look for the café before leaving?"
  ],
  related: [
    "A389",
    "A395"
  ]
};
