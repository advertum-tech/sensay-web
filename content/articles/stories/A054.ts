import type { StorySource } from "./types";

export const story054: StorySource = {
  id: "A054",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Replacing Dragon",
  headline: [
    "Alternatives to Dragon",
    "by the job you need"
  ],
  summary: "For plain typing, start with Win + H on Windows 11 or Dictation on Mac. For spoken commands, test Windows Voice Access or Mac Voice Control. If you depend on custom vocabulary, check the language and try adding a term before retiring Dragon.",
  cover: {
    type: "decision-tree",
    title: "Do you need window control?",
    question: "Must you switch between apps by voice as well as write?",
    yes: {
      label: "Test voice control",
      detail: "Try Voice Access on Windows 11 or Voice Control on Mac. Check vocabulary separately."
    },
    no: {
      label: "Start with text",
      detail: "Try built-in dictation. If a name keeps failing, test a custom dictionary."
    }
  },
  lead: "Imagine you usually say a supplier’s name, switch to a calendar by voice and add a delivery note. A replacement can type the note beautifully and still leave you reaching for a mouse.",
  chapters: [
    {
      label: "Plain text",
      title: "Get one sentence onto the page",
      body: [
        {
          intro: "Click a blank note and try",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Win + H",
          outro: " on Windows 11 with internet access. On Mac, use the shortcut in System Settings → Keyboard → Dictation and stop with Escape. These built-in starting points require no extra dictation purchase."
        },
        {
          intro: "If a held key suits you,",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " can enter a dictated note on a supported desktop. It is free during the private beta. Treat spoken window control and importing Dragon vocabulary as separate requirements."
        }
      ]
    },
    {
      label: "The supplier",
      title: "Add a term, then leave the document",
      body: [
        "Try a fictional name such as “Keldren”. Correct it once, open a fresh note and try it in a different sentence. A typed correction doesn’t establish that a tool learned the word.",
        {
          intro: "On supported versions,",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/history-of-voice-access-updates",
          label: "Windows Voice Access",
          outro: " includes Add to vocabulary."
        },
        {
          intro: "On Mac, check",
          link: "https://support.apple.com/en-mz/guide/mac-help/mchl3eb7b79a/mac",
          label: "custom vocabulary for Voice Control",
          outro: " in your chosen language. If the option is missing, test a dictionary in another tool or keep your existing setup for that job."
        }
      ]
    },
    {
      label: "The window",
      title: "Can you finish without a mouse?",
      body: [
        {
          intro: "Open a calendar and a blank document. In",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/use-voice-to-work-with-windows-and-apps",
          label: "Voice Access",
          outro: " on Windows 11, say “Switch to” followed by the name of the open app. Use “Switch to Calendar” only if the app is called Calendar. If several windows are numbered, say the number of the one you want. On Mac enable Voice Control under Accessibility and check its command list for the corresponding app command. Voice Control takes over dictation while it’s on."
        },
        "Check which window is active before dictating. If your work also uses a Dragon macro, repeat that exact workflow before switching. A successful app change says little about a multi-step macro."
      ]
    }
  ],
  cta: [
    "Try the",
    "second delivery.",
    "Make a new note for Keldren in another window. Keep a list of any steps you still perform by hand."
  ],
  related: [
    "A376",
    "A083"
  ]
};
