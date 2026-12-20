import type { StorySource } from "./types";

export const story044: StorySource = {
  id: "A044",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  updatedAt: "2026-12-20T17:12:00Z",
  topic: "Languages",
  headline: [
    "Why voice typing",
    "uses the wrong language"
  ],
  summary: "Identify which tool is listening. If it doesn’t support your spoken language and region, choose one that does. Windows voice typing follows the input language. Mac Dictation has its own language choices. For a separate recognizer, check the selected service or model. To keep a name such as Björn Åkesson right across languages, save it in the tool’s word list if it has one; a one-off correction doesn’t carry over.",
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
    },
    {
      label: "Two languages",
      title: "Switch from Swedish to English in one document",
      body: [
        "Suppose you write a Swedish status note with one English line for a colleague abroad. First “Mötet flyttas till fredag.” Then “Björn Åkesson will send the slides on Friday.” The å and ö in the name are your test.",
        {
          intro: "On Windows,",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "voice typing",
          outro: " lists Swedish (Sweden) among its languages and follows the input language. Install Swedish and English as input languages. Before each sentence, stop voice typing, press Windows key + Spacebar to switch the input language, then press Windows key + H again and speak."
        },
        {
          intro: "On a Mac, add both under Keyboard → Dictation → Edit next to Languages, then switch with the language beside the cursor. Apple’s",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Dictation guide",
          outro: " says Dictation isn’t available in every language and points to the macOS Feature Availability page. Check that Swedish appears in your list."
        },
        {
          figure: {
            type: "flowchart",
            title: "One name across two languages and a restart",
            steps: [
              { icon: "voice", label: "Swedish line", detail: "Swedish selected. Say “Mötet flyttas till fredag.”" },
              { icon: "key", label: "Switch language", detail: "Stop, switch to English, start again. Say the line with Björn Åkesson. Note how the name came out." },
              { icon: "field", label: "Fix or save", detail: "Either correct the name in the text once, or add “Björn Åkesson” to the tool’s word list if it has one." },
              { icon: "text", label: "Restart and repeat", detail: "Quit the app, open a new document, say a new line with the name. Write down what stayed." },
            ],
          },
        },
        "These three steps look alike but change different things. Switching the language changes how the whole next sentence is heard. In English, the recognizer may write the name without å and ö. Correcting the name by hand fixes only that one spot in the text. The next time you say the name, even two lines further down in the same document, the tool can write it the same wrong way. Only a saved word is meant to carry over to the next sentence.",
        {
          intro: "Wispr Flow’s",
          link: "https://docs.wisprflow.ai/articles/4052411709-teach-flow-your-words-with-the-dictionary",
          label: "Dictionary",
          outro: " takes a word with the exact spelling and capitals you want. For a recurring error, turn on Correct a misspelling only and enter the wrong version Flow produces, such as “Bjorn Akesson.”"
        },
        {
          intro: "Superwhisper’s",
          link: "https://superwhisper.com/docs/get-started/interface-vocabulary.md",
          label: "Vocabulary",
          outro: " has two tools. Vocabulary words are sent with your audio as hints. Replacements run after transcription and swap text exactly as you defined it, so “Bjorn Akesson” can always become “Björn Åkesson.”"
        },
        "The Windows voice typing and Mac Dictation pages we read don’t describe a personal word list. With them, the fix is a typed correction each time.",
        {
          intro: "Sensay’s",
          link: "https://www.sensay.app/",
          label: "site",
          outro: " lists 50+ languages and names English, Spanish, French and German among them, but not Swedish. Sensay for Mac 0.3.1 has no manual language picker and no word list, so try the Swedish line on its own before you rely on it."
        },
        "Now the restart. Quit the app or restart the computer. Open a new document and say “Ring Björn Åkesson i morgon” in Swedish, then “Ask Björn Åkesson for the slides” in English. Record what stayed: the language you picked, the spelling of the name and any saved word.",
        {
          label: "Restart check",
          template: "Tool and version: \nLanguage still selected after restart (yes / no): \nSwedish line — name exactly “Björn Åkesson” (yes / no): \nEnglish line — name exactly “Björn Åkesson” (yes / no): \nSaved in a word list before the restart (yes / no, which list):"
        },
        "Don’t read one correct name as learning. If you saved the word, a correct result shows that the word list works. If you saved nothing and the name came out right once, say two more new sentences with it before you count on it."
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
