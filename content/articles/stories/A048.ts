import type { StorySource } from "./types";

export const story048: StorySource = {
  id: "A048",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Model comparisons",
  headline: [
    "Whisper vs. Parakeet",
    "on Spanish names"
  ],
  summary: "Whisper small and Parakeet TDT 0.6B v3 kept the names and running order in all three synthetic Spanish cues. To choose between them, try a harder surname or a live rehearsal.",
  cover: {
    type: "comparison",
    title: "Three Spanish cues, two local recognizers",
    criterion: "Reference",
    options: [
      {
        label: "Whisper small"
      },
      {
        label: "Parakeet v3"
      }
    ],
    rows: [
      {
        label: "Inés toca después de Raúl.",
        values: [
          "Inés toca después de Raúl.",
          "Inés toca después de Raúl."
        ]
      },
      {
        label: "El coro sale primero.",
        values: [
          "El coro sale primero.",
          "El coro sale primero."
        ]
      },
      {
        label: "Raúl canta antes de Inés.",
        values: [
          "Raúl canta antes de Inés.",
          "Raúl canta antes de Inés."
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
      label: "The rehearsal",
      title: "Who plays first?",
      body: [
        "Raúl comes before Inés in both name cues, even though the two sentences put the names in opposite order. The middle cue puts the choir first. We checked the accents in all four name occurrences per pass and counted reversals separately. Both configurations needed zero name repairs and made zero order errors in either pass.",
        {
          intro: "We generated the three cues with the Mónica voice on macOS 26.6.2 at 165 words per minute. On December 16, 2026, we ran the same mono 16 kHz WAV files twice, reversing the sequence for the second pass. On an M3 Pro CPU we used",
          link: "https://huggingface.co/ggerganov/whisper.cpp",
          label: "whisper.cpp 1.9.2 with multilingual small Q5_1",
          outro: " and Spanish selected. Parakeet TDT 0.6B v3 ran in the Sensay local speech service with NeMo 2.5.0 on CPU.",
        },
        {
          intro: "We timed one more pass through the",
          storyId: "A361",
          label: "Sensay Mac client’s transcription code",
          outro: ". The local servers were already running. In table order, Parakeet returned the three lines in 573, 584 and 575 ms. Whisper took 3,605, 3,601 and 3,688 ms. Each timer stopped when the client had text, before any paste. Three requests per setup tell us very little about a live show.",
        },
        "These three clean recordings leave out the piano, room noise and a director changing the order mid-sentence. Try one unfamiliar surname in two different positions before relying on a printed program.",
      ],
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
    "A359"
  ]
};
