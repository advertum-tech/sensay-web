import type { StorySource } from "./types";

export const story426: StorySource = {
  id: "A426",
  status: "published",
  publishedAt: "2026-12-20T17:04:00Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Accessibility",
  headline: ["Draft and edit by voice", "with dysgraphia"],
  summary: "Make a three-word plan, dictate one sentence for each word, then have the computer read the paragraph back and fix only the word that sounds wrong. On a Mac, Voice Control replaces a word when you say “Replace screen with green.” On Windows 11, voice access corrects it from a numbered list or letter by letter. Undo with Command-Z or Ctrl+Z, or say “Undo that” in voice access. Commands checked in Apple and Microsoft documentation on December 20, 2026.",
  cover: {
    type: "flowchart",
    title: "Three separate jobs: say it, hear it, fix one word",
    steps: [
      { icon: "text", label: "Plan", detail: "Three words, one per idea: plumber · key · text." },
      { icon: "voice", label: "Dictate", detail: "One sentence per plan word. Don’t fix anything yet." },
      { icon: "field", label: "Listen", detail: "Have the computer read the paragraph aloud. Note the word that sounds wrong." },
      { icon: "voice", label: "Fix one word", detail: "Replace only that word: by voice, or double-click it and dictate it again. Leave the rest." },
      { icon: "key", label: "Undo or listen again", detail: "Command-Z, Ctrl+Z or “Undo that” if the fix went wrong. Then listen once more." },
    ],
  },
  lead: "Imagine the plumber is coming on Friday and you need to leave a note. Typing it means stopping at every word you’re not sure how to spell. Dictating it is faster, until one word comes out wrong and fixing it sends you back to the keyboard. Below, the three jobs are kept apart: saying the words, hearing them back and fixing one word. This is about getting text onto the screen. It isn’t advice about dysgraphia itself.",
  chapters: [
    {
      label: "Plan and dictate",
      title: "Turn three words into a paragraph",
      body: [
        "Write or say three words that carry the message, one for each idea. For the plumber note, that’s plumber · key · text. You don’t need to spell them well. They only remind you what comes next.",
        "Click in a blank note: Notes on a Mac, Notepad or Word on Windows. Say one sentence for each plan word and pause between sentences. Leave every mistake for later, so you switch from speaking to fixing only once.",
        {
          template: "The plumber comes on Friday at four. Leave the spare key under the green pot by the back door. Text me when you’re done.",
          label: "The plumber note: one sentence per plan word",
        },
        {
          intro: "On a Mac, built-in Dictation starts with the Microphone key, the Dictation shortcut or Edit → Start Dictation, as described in",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple’s Dictation guide",
          outro: ". On Windows, select a text field and press the Windows logo key + H. Voice typing needs an internet connection.",
        },
        "Sensay is another way to do this step on macOS 13 or later, Windows 10 and 11, and Linux. Click in the note, hold the recording shortcut, say one sentence and release. The text lands at the cursor. Sensay sends the recording to a speech service over the network. It’s free for a limited time and needs no account. It has no voice commands, so fixing and undoing happen with the tools in the next two chapters.",
        {
          intro: "Sensay needs you to hold a key for the whole sentence. If holding a combination is hard, read",
          storyId: "A328",
          label: "how Sticky Keys behaves with a held shortcut",
          outro: " before you rely on it.",
        },
      ],
    },
    {
      label: "Listen",
      title: "Hear the paragraph before you fix anything",
      body: [
        {
          intro: "On a Mac, turn on Speak selection in System Settings → Accessibility → Read & Speak. Select the paragraph and press Option-Esc, the default shortcut. Press it again to stop. Apple’s",
          link: "https://support.apple.com/guide/mac-help/mh27448/mac",
          label: "Read & Speak guide",
          outro: " shows how to pick a different shortcut.",
        },
        {
          intro: "On Windows, Word reads text aloud from Review → Read Aloud, or with Ctrl + Alt + Space. Microsoft’s",
          link: "https://support.microsoft.com/en-us/word/listen-to-your-word-documents",
          label: "Read Aloud guide",
          outro: " says it’s available in Office 2019, Office 2021 and Microsoft 365. In Word for Mac the shortcut is Ctrl + Option + Space.",
        },
        {
          intro: "Without Word, use Narrator, the Windows screen reader. Turn it on with Ctrl + Windows logo key + Enter. Click before the first word of the note and press Narrator + R to read from the cursor. Caps Lock and Insert both work as the Narrator key. Press Ctrl to stop reading. Microsoft’s",
          link: "https://support.microsoft.com/en-us/accessibility/windows/narrator/chapter-4-reading-text",
          label: "Narrator reading guide",
          outro: " lists the other reading commands.",
        },
        "Listen for two things: a missing word, and a word that sounds wrong. Suppose you hear “under the screen pot.” That’s the one word to fix.",
        "Listening has one blind spot. “Four” and “for” sound the same, and so do “two” and “to.” Look at times, numbers and names on the screen as well. In the plumber note, check that “at four” is a time, not “at for.”",
        {
          intro: "For more on reading a draft aloud on a Mac, see",
          storyId: "A323",
          label: "reading back dictated text",
          outro: ".",
        },
        {
          intro: "If you use Windows and want to compare Word Read Aloud with Narrator, see",
          storyId: "A325",
          label: "listening to a draft on Windows",
          outro: ".",
        },
      ],
    },
    {
      label: "Fix one word",
      title: "Change “screen” to “green” without retyping the sentence",
      body: [
        {
          figure: {
            type: "before-after",
            title: "One word changes, the sentence stays",
            before: { label: "As dictated", text: "Leave the spare key under the screen pot by the back door.", highlight: "screen" },
            after: { label: "After one replacement", text: "Leave the spare key under the green pot by the back door.", highlight: "green" },
          },
        },
        {
          intro: "On a Mac with Voice Control on, say “Replace screen with green.” Apple’s",
          link: "https://support.apple.com/guide/mac-help/mh40719/mac",
          label: "Voice Control guide",
          outro: " gives the same pattern with “Replace cat with dog” in Dictation mode. This command belongs to Voice Control, not to the Dictation you start with the Microphone key. Voice Control lives in System Settings → Accessibility → Voice Control, which also has a tutorial.",
        },
        {
          intro: "On Windows 11 with voice access, say “Correct screen.” Microsoft’s",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/correct-text-with-voice",
          label: "correction guide",
          outro: " says a window opens with numbered suggestions. Say “Click” and the number of “green.” If “green” isn’t in the list, say “Spell that” and spell it letter by letter. If spelling is the hard part, use the double-click route below instead.",
        },
        {
          intro: "Windows voice typing (Windows logo key + H) only works on the last thing you said. Its",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "command list",
          outro: " has “Select that” and “Delete that” for the last spoken word or phrase. So if the wrong word is in the sentence you just said, say “Delete that” and say the sentence again.",
        },
        "With a mouse, double-click “screen” to select it, then dictate “green” with any dictation tool, Sensay included. Check that “screen” is gone and isn’t sitting next to “green.”",
        {
          intro: "If the fix made things worse, undo it. On a Mac, press Command-Z. Apple’s",
          link: "https://support.apple.com/en-us/102650",
          label: "shortcut list",
          outro: " adds Shift-Command-Z to redo. On Windows, press Ctrl+Z, or say “Undo that” in voice access or voice typing.",
        },
        "Then select the paragraph and listen once more. If “green pot” sounds right and “at four” still looks like a time, the note is done.",
      ],
    },
    {
      label: "Fewer keys",
      title: "If you want to use the keyboard as little as possible",
      body: [
        {
          figure: {
            type: "comparison",
            title: "Built-in voice tools for the whole note",
            criterion: "Job",
            options: [{ label: "Mac: Voice Control" }, { label: "Windows 11: voice access" }],
            rows: [
              { label: "Turn it on", values: ["System Settings → Accessibility → Voice Control.", "Settings → Accessibility → Speech → Voice access. Windows 11, version 22H2 or later."] },
              { label: "Dictate", values: ["Speak in Dictation mode, which is on by default.", "Speak while voice access is listening. Say “Voice access wake up” if it’s asleep."] },
              { label: "Fix one word", values: ["“Replace screen with green.”", "“Correct screen,” then “Click” and a number, or “Spell that.”"] },
              { label: "Undo", values: ["Command-Z on the keyboard.", "“Undo that.”"] },
              { label: "Hear it back", values: ["Turn on Speak selection in Accessibility → Read & Speak. Then select the text and press Option-Esc.", "Word: Review → Read Aloud. Without Word: Narrator (Ctrl + Windows + Enter), then Narrator + R."] },
            ],
          },
        },
        {
          intro: "Voice access handles dictating, fixing and undoing by voice. Microsoft’s",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/set-up-voice-access",
          label: "setup guide",
          outro: " says it works without an internet connection and lists the supported languages, starting with several kinds of English, Spanish, German and French.",
        },
        "On a Mac, Voice Control dictates and replaces words. If you say a command and it gets typed into the note instead, say “Command mode.” Voice Control then responds only to commands until you switch back with “Dictation mode.” Listening still uses the Speak selection shortcut.",
        "Sensay fits when typing is the hard part and one held key per sentence is fine. It doesn’t fix or undo words by voice, so pair it with a double-click and the undo shortcut, or with the built-in tools above. Voice Control and voice access are Mac and Windows features. On Linux, Sensay covers the dictation step. We didn’t check a Linux read-aloud tool for this article.",
        {
          intro: "To try dictation on the forms and fields you fill most often, see",
          storyId: "A318",
          label: "setting up an alternative input method",
          outro: ".",
        },
      ],
    },
  ],
  cta: ["Dictate the", "plumber note.", "Make a three-word plan, say one sentence per word, listen once and fix only the word that sounds wrong."],
  related: ["A323", "A318"],
};
