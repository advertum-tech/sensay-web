import type { StorySource } from "./types";

export const story238: StorySource = {
  id: "A238",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "AI cleanup",
  headline: [
    "What AI dictation",
    "can change in a sentence"
  ],
  summary: "AI cleanup can drop a false start, fix grammar or reword the whole sentence, depending on the level you choose. Before you send, check which amount survived and that “can’t” is still there. When an amount or a refusal matters, use a raw level such as Flow’s None or Superwhisper’s Voice to text and delete the false start yourself.",
  cover: {
    type: "before-after",
    title: "One correction, one refusal",
    before: {
      label: "Said out loud",
      text: "Tell Priya the refund is one hundred eighty dollars, no, one hundred eight dollars, and we can’t waive the late fee.",
      highlight: "one hundred eighty dollars, no,"
    },
    after: {
      label: "Edited by hand",
      text: "Tell Priya the refund is $108, and we can’t waive the late fee.",
      highlight: "$108"
    }
  },
  lead: "Imagine you dictate a note to the colleague who handles Priya’s account. You say the wrong refund amount, correct it, and add that the late fee stays. Your colleague will act on two decisions: refund $108, and don’t waive the fee.",
  chapters: [
    {
      label: "The reference",
      title: "Write down the two decisions first",
      body: [
        "Before you dictate, write the two decisions on paper: refund $108, late fee stays. Then open a blank note, click in it and say the line at your normal pace, correction included.",
        { quote: "Tell Priya the refund is one hundred eighty dollars, no, one hundred eight dollars, and we can’t waive the late fee." },
        "The paper is your reference. Even a raw transcript can mishear a word, so compare every version with what you wrote down, not with each other."
      ]
    },
    {
      label: "Three levels",
      title: "Change how much editing happens",
      body: [
        "We read Wispr Flow and Superwhisper documentation on December 19, 2026. Both let you choose how much the app edits. We didn’t run either app, so the results below are what to look for, not output we recorded. Write the app version and the setting next to each result you get.",
        {
          intro: "Raw. In Wispr Flow on Mac or Windows, set",
          link: "https://docs.wisprflow.ai/articles/4283510616-Auto-Cleanup%3A-control-how-much-Flow-edits-your-dictation",
          label: "Auto Cleanup to None",
          outro: ". Flow then pastes the raw transcript, including filler words, false starts and spoken errors."
        },
        {
          intro: "In Superwhisper, use a mode with the",
          link: "https://superwhisper.com/docs/modes/built-in",
          label: "Voice to text preset",
          outro: ". It’s transcription only, with no AI processing. The result still gets punctuation and your Vocabulary."
        },
        "At the raw level, expect both amounts in the note. You delete “one hundred eighty dollars, no,” yourself, and “can’t” stays as you said it.",
        {
          intro: "If you want an app with no cleanup step at all,",
          link: "https://www.sensay.app/download",
          label: "Sensay",
          outro: " runs on macOS 13 or later, Windows 10 and 11 on x64, and Linux. Click in the note, hold the recording shortcut, say the line and release. The recognized text is inserted at the cursor without a style rewrite, so you remove the false start by hand."
        },
        {
          intro: "Sensay’s",
          link: "https://www.sensay.app/facts",
          label: "hosted recognition",
          outro: " sends the recording to a speech service over the network. It’s free for a limited time, with no account to create."
        },
        "Light. Flow uses Light when no level is set. It removes filler words and fixes grammar. A new Superwhisper install starts with one mode that uses the Message preset. Message removes speech artifacts and filler words and fixes grammar and punctuation.",
        "Neither page says whether “one hundred eighty dollars, no” counts as an artifact. That’s what you’re checking. You may get $108 alone, both amounts, or $180.",
        "Rewrite. Flow’s Medium level adds rewording for clarity and conciseness. In Superwhisper on Mac 3.5.0 or later, a Message mode that uses Superwhisper’s own language model, S1-Language, has a Polish setting: Light, Standard or Heavy. It sets how much the AI may change what you said. The Super preset goes further and adapts the message to the app you’re writing in.",
        "At this level the whole sentence can change shape. “We’re unable to waive the late fee” keeps the refusal. “We can waive the late fee” reverses it. Read the verb, not just the punctuation.",
        {
          intro: "If you’re choosing between two apps that polish by default, run",
          storyId: "A424",
          label: "the same line in Typeless and Wispr Flow",
          outro: "."
        }
      ]
    },
    {
      label: "The reader",
      title: "Imagine your colleague acting on the note",
      body: [
        "Hide the recording and read each result as the colleague would. “The refund is $180” sends Priya $72 too much. “The refund is $180 or $108” makes your colleague ask you. “We can waive the late fee” promises something you refused.",
        "A result passes only if it shows one amount, $108, and a refusal before “waive”: “can’t”, “cannot” or “unable to”. If the raw version passes and the polished one doesn’t, the change happened in the editing step.",
        "Use the same two checks on your own messages. The corrected number or date appears once. Every “no”, “not”, “won’t” or “can’t” you said is still attached to the same verb.",
        "Now change one thing: say “and we can waive the late fee this once”. The right result keeps “can” and “this once”. A cleanup that turns it into a refusal is just as wrong as one that drops “can’t”.",
        "A hand edit can be as short as “Priya: refund $108, late fee stays.” Use a raw level for amounts, dates and refusals. Use stronger editing on a copy you can compare with the paper."
      ]
    }
  ],
  cta: [
    "Read it as",
    "the colleague.",
    "Hide the recording. Would someone acting only on your finished note refund $108 and keep the late fee?"
  ],
  related: [
    "A172",
    "A414"
  ]
};
