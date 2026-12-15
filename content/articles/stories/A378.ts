import type { StorySource } from "./types";

export const story378: StorySource = {
  id: "A378",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Language support",
  headline: [
    "Choose a speech model",
    "for your language"
  ],
  summary: "Find your spoken language on the exact model’s list and check that the app accepts it for transcription. Then try familiar names, ordinary sentences and the spellings your reader needs. The trial tells you how well the model handles your writing.",
  cover: {
    type: "flowchart",
    title: "From a language code to a usable line",
    steps: [
      {
        label: "Identify",
        detail: "Find the model version and the spoken language on its list."
      },
      {
        label: "Verify",
        detail: "Confirm the app can transcribe in that language."
      },
      {
        label: "Try",
        detail: "Speak a familiar line, then change a key word."
      },
      {
        label: "Read",
        detail: "Check spelling and meaning in both results."
      }
    ]
  },
  lead: "An invitation says “Kohtume Pärnus.” Moving the picnic to Tartu changes only the last word. It also gives you a compact way to test an Estonian recognizer on a piece of writing that matters.",
  chapters: [
    {
      label: "Before setup",
      title: "Read two language lists",
      body: [
        {
          intro: "The language of a settings window tells you little about what you can say into the microphone. Look up the exact model. For example,",
          link: "https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3",
          label: "NVIDIA’s Parakeet TDT 0.6B v3 card",
          outro: " lists Estonian under “et.”"
        },
        "Now check the app. Does this mode accept Estonian speech and return Estonian text? If it only offers translation into English, it won’t write this invitation. If support is unclear, ask the provider for a sample or a trial before installing a large model."
      ]
    },
    {
      label: "Your invitation",
      title: "Move the picnic",
      body: [
        "Dictate “Kohtume Pärnus” in your usual voice. Look for the full place name, including ä and the ending. In a separate take, say “Kohtume Tartus.” Check whether the invitation now puts the meeting in Tartu. Compare both against the written versions here.",
        "If one place keeps losing a letter, try a longer invitation and another familiar place. A single difficult name might be worth typing by hand. Repeated changes to the destination make this a poor fit for invitations."
      ]
    }
  ],
  cta: [
    "Bring your",
    "own pair.",
    "Draft two invitations in your language with different destinations. Mark the part your guest would need to get right before you try either line."
  ],
  related: [
    "A047",
    "A375"
  ]
};
