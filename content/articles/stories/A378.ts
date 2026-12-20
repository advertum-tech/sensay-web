import type { StorySource } from "./types";

export const story378: StorySource = {
  id: "A378",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-20T16:28:00Z",
  topic: "Language support",
  headline: [
    "Choose a speech model",
    "for your language"
  ],
  summary: "Find your spoken language on the exact model’s list and check that the app accepts it for transcription. Then try familiar names, ordinary sentences and the spellings your reader needs. If you switch languages in one document, compare a fixed language per line with automatic detection, and check that each line comes back in the language you spoke, accents included.",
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
    },
    {
      label: "Two languages",
      title: "Switch between English and Spanish in one document",
      body: [
        "A language list tells you a model accepts Spanish. It doesn’t tell you what happens when you speak English, then Spanish, then English again in the same note. Test that separately, with three lines that carry a name and accents.",
        {
          label: "Three test lines",
          template: "Remind Begoña that the picnic moved to Cádiz.\nBegoña, el pícnic es en Cádiz el sábado.\nSee you Saturday, Begoña."
        },
        "Say them in order into one blank note, one recording per line. Press Enter by hand between lines, so each line is its own take in both rounds. For each line, check two things. Did it come back in the language you spoke, or was it translated? Did ñ, á and í survive in Begoña, Cádiz, pícnic and sábado?",
        "Run the three lines twice in each app. First set the language by hand before each line and count how many times you changed the setting. Then use automatic detection and change nothing. Count one correction for each word you had to change by hand.",
        {
          intro: "In Handy, the model decides what you can set.",
          link: "https://handy.computer/docs/models",
          label: "Parakeet V3",
          outro: " lists English and Spanish, but its language is detected automatically and can’t be specified, so you can only run the automatic round. Whisper models let you pick the language or let it auto-detect, and the model guide points to Handy’s settings for choosing a language. Whisper also offers optional translation to English. Keep translation off, or the Spanish line comes back in English by design."
        },
        {
          intro: "In Superwhisper, a mode set to Automatic can return",
          link: "https://superwhisper.com/docs/common-issues/language-detection.md",
          label: "non-English dictation as English text",
          outro: ". To find where a line changed, open the dictation on Home and choose Raw to see the transcript before AI processing. Record the text that landed in the note, not the Raw version."
        },
        "For the manual round in Superwhisper, make one mode for English and one for Spanish and switch modes between lines. For the automatic round, Superwhisper suggests adding one phrase to Vocabulary: “y también puede incluir palabras en español.” With that hint, it says you can switch languages in one session without changing settings.",
        {
          intro: "The",
          link: "https://www.sensay.app/",
          label: "Sensay site",
          outro: " lists more than 50 languages, including English and Spanish. It doesn’t describe a language setting, so run the three lines once and record what comes back. Sensay sends each recording to a hosted speech service, so this test needs a network connection."
        },
        "We checked these publisher pages on December 20, 2026. We didn’t run the three lines in any app, so there are no results here to copy.",
        {
          label: "One run",
          template: "App and model —\nLanguage setting (manual or automatic) —\nSetting changes —\nLine 1 in the note — kept English? accents? —\nLine 2 in the note — kept Spanish? accents? —\nLine 3 in the note — kept English? accents? —\nWords changed by hand —"
        },
        "Read the runs side by side. If the automatic round kept all three lines in their own language with every accent, you can skip the switching. If it translated line 2 or turned Cádiz into Cadiz, compare that with the cost of changing a setting before every Spanish line. Your count answers the question for your two languages, not for every pair.",
        {
          intro: "For longer English and Spanish passages, see",
          storyId: "A380",
          label: "dictation with mixed English and Spanish speech",
          outro: "."
        }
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
