import type { StorySource } from "./types";

export const story044: StorySource = {
  id: "A044",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Languages",
  headline: [
    "Why voice typing",
    "uses the wrong language"
  ],
  summary: "Identify which tool is listening. If it doesn’t support your spoken language and region, choose one that does. Windows voice typing follows the input language. Mac Dictation has its own language choices. For a separate recognizer, check the selected service or model.",
  cover: {
    type: "decision-tree",
    title: "Check the recognizer first",
    question: "Does this tool support your spoken language?",
    yes: {
      label: "Try one language",
      detail: "Select it if possible. Test a sentence in just that language."
    },
    no: {
      label: "Check alternatives",
      detail: "Check the language and region list. If yours is missing, choose a tool that supports it."
    }
  },
  lead: "You switch the spelling dictionary to Spanish. “La tienda abre mañana” still comes back as an odd collection of English words. The dictionary can be doing exactly what you asked while a different tool listens in English.",
  chapters: [
    {
      label: "Which microphone?",
      title: "Follow the control that started listening",
      body: [
        {
          intro: "If you started with Windows key + H, check the",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing language list",
          outro: ". With the right input language installed, use Windows key + Space to select it. Restart voice typing in an empty document."
        },
        {
          intro: "For",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Mac Dictation",
          outro: ", open System Settings, Keyboard, Dictation and edit Languages. Add the supported language and region. With several enabled, use the language beside the cursor to switch during dictation."
        }
      ]
    },
    {
      label: "A separate app",
      title: "Keep the sentence simple",
      body: [
        "If you used a desktop app’s shortcut, check that app’s speech service and its supported languages. Some tools detect language automatically. Changing the keyboard alone may leave the recognizer untouched.",
        "For example, Sensay for Mac 0.3.1 has no manual speech-language picker. If you use your own speech server, check the model running there. Keep the same service for both trials.",
        "Say the full Spanish line on its own. Next, add the store name you usually include. If the first line works and only the name goes wrong, type the name directly. That gives you a different problem from losing the whole sentence."
      ]
    }
  ],
  cta: [
    "Change the",
    "day.",
    "Try “La tienda abre hoy.” Check whether you got “today” in Spanish before you retry the store name."
  ],
  related: [
    "A041",
    "A042"
  ]
};
