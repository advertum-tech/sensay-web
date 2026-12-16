import type { StorySource } from "./types";

export const story047: StorySource = {
  id: "A047",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Choosing a recognizer",
  headline: [
    "What to ask before choosing",
    "a Parakeet dictation app"
  ],
  summary: "Check the exact Parakeet version, the languages the app exposes and where recognition runs. Then check the desktop requirements and try a real sentence in your target field. A model name alone can’t settle any of those questions.",
  cover: {
    type: "mind-map",
    title: "What sits behind the Parakeet label?",
    topic: "Your setup",
    branches: [
      {
        label: "Version",
        detail: "Ask for the full model name and revision."
      },
      {
        label: "Language",
        detail: "Compare the model card with the app’s actual options."
      },
      {
        label: "Computer",
        detail: "Check desktop support and where the model runs."
      },
      {
        label: "Output",
        detail: "Try a sentence in the field you use."
      }
    ]
  },
  lead: "An English-speaking tour guide adds a Spanish walk on weekends. The guide already has a dictation app marked “Parakeet.” Will it handle the new route notes?",
  chapters: [
    {
      label: "Start with the suffix",
      title: "Two similar names, different lists",
      body: [
        {
          intro: "NVIDIA describes",
          link: "https://huggingface.co/nvidia/parakeet-tdt-0.6b-v2",
          label: "Parakeet TDT 0.6B v2",
          outro: " as an English speech recognizer."
        },
        {
          intro: "The",
          link: "https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3",
          label: "v3 model card",
          outro: " lists 25 languages, including Spanish. That makes v3 worth investigating. The app might still restrict input to English or use a different revision. Ask which version actually serves this mode and whether it accepts Spanish."
        },
        {
          intro: "In Sensay for Mac 0.3.1, Settings → Speech service shows “Sensay Parakeet.” That identifies a service. It doesn’t tell you the model revision or which languages the service accepts. For a Spanish comparison, see how",
          storyId: "A048",
          label: "Whisper and Parakeet handled names",
          outro: " in the same three recordings.",
        }
      ]
    },
    {
      label: "On the tour laptop",
      title: "Find out who runs the model",
      body: [
        "If a service does the recognition, check the desktop client’s OS requirements and whether you’ll have access to that service on the route. For on-device recognition, check the app’s supported processors, memory and storage for the selected model. A server’s hardware list won’t tell you what the laptop needs.",
        "Dictate “La visita empieza en el patio” into a spare itinerary. Check for the courtyard, then change “patio” to “jardín” in a second take. If the result stays in English, check for translation or an English-only setting before dismissing the model."
      ]
    }
  ],
  cta: [
    "Check a",
    "second stop.",
    "Read the second itinerary line. Would your group go to the jardín? If the app still says “patio,” fix the stop and keep Spanish marked unverified."
  ],
  related: [
    "A378",
    "A369"
  ]
};
