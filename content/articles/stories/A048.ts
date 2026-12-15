import type { StorySource } from "./types";

export const story048: StorySource = {
  id: "A048",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Model comparisons",
  headline: [
    "Whisper vs. Parakeet",
    "for the work you do"
  ],
  summary: "Compare two specific configurations that accept your language. Keep the input and settings as similar as possible and judge the corrections and waiting time together. If the app hides model versions, report your result as a comparison of its two modes.",
  cover: {
    type: "comparison",
    title: "A shortlist for Spanish dictation",
    criterion: "Check",
    options: [
      {
        label: "Whisper"
      },
      {
        label: "Parakeet"
      }
    ],
    rows: [
      {
        label: "Candidate",
        values: [
          "Whisper small, multilingual",
          "Parakeet TDT 0.6B v3"
        ]
      },
      {
        label: "Language check",
        values: [
          "Confirm Spanish in the app. Avoid English-only small.en.",
          "Confirm Spanish in the app for v3."
        ]
      },
      {
        label: "Same script",
        values: [
          "Count repairs and time the wait after speaking.",
          "Repeat both lines. Count repairs and time the same wait."
        ]
      }
    ]
  },
  lead: "The school concert program has to spell every performer’s name correctly. During rehearsal the stage manager also needs quick notes about the order of the acts. The best setting for the printed program might be awkward backstage.",
  chapters: [
    {
      label: "Pick a pair",
      title: "Know what you’re comparing",
      body: [
        {
          intro: "For Spanish,",
          link: "https://github.com/openai/whisper",
          label: "OpenAI’s model table",
          outro: " distinguishes multilingual small from English-only small.en. Confirm that your app offers Spanish transcription with the former."
        },
        {
          intro: "For the other candidate,",
          link: "https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3",
          label: "NVIDIA lists Spanish for Parakeet TDT 0.6B v3",
          outro: ". Confirm the app’s mode here too. The labels “Sensay Whisper” and “Sensay Parakeet” in Sensay for Mac 0.3.1 identify services. Those labels don’t establish that this particular pair is running."
        }
      ]
    },
    {
      label: "Two decisions",
      title: "Keep separate notes",
      body: [
        "Try “Inés toca después de Raúl” in an empty program draft, then “El coro sale primero” in a cue list. Keep the mic, connection, target app and rewriting settings fixed across modes. Repeat both lines with the other mode first.",
        "For each take, record the wait from the end of speech until the full text settles, with zero wait if already complete. Count name repairs and flag any change in performance order. Mark missing results as failures.",
        "Eliminate a mode that repeatedly reverses the order for cues, even if it finishes first. If both preserve the order, a consistently shorter wait could break the tie backstage. For print, compare the work of checking names against the roster."
      ]
    }
  ],
  cta: [
    "Choose for",
    "one job.",
    "Write “program” or “cues” above your results. If you also changed computers or apps, name both setups in the verdict."
  ],
  related: [
    "A047",
    "A374"
  ]
};
