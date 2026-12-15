import type { StorySource } from "./types";

export const story329: StorySource = {
  id: "A329",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Keyboard activation",
  headline: [
    "Dictate without aiming",
    "at a tiny microphone button"
  ],
  summary: "On Windows 11 with internet access and English (US) input, focus a text field and press Win + H. Wait for Listening, speak, then say “Stop listening” and confirm the state changed. Win + Alt + H gives you keyboard access to the voice typing menu.",
  cover: {
    type: "flowchart",
    title: "Windows 11 voice typing in US English",
    steps: [
      {
        label: "Start by key",
        detail: "With a working mic and internet, press Win + H in a blank document."
      },
      {
        label: "Check the cue",
        detail: "Wait for Listening before saying “The path turns left.”"
      },
      {
        label: "Finish by voice",
        detail: "Say “Stop listening.” If still listening, use Win + Alt + H to reach the microphone control by keyboard."
      }
    ]
  },
  lead: "It takes a second to lose sight of a tiny pointer on a crowded desktop. The troublesome moment can come after the sentence, when the microphone is still listening and you need to stop.",
  chapters: [
    {
      label: "Keyboard access",
      title: "Locate the backup control first",
      body: [
        {
          intro: "Open an empty Notepad document. Use your usual keyboard navigation to put the caret in the writing area. Press Win + H. While the test is still silent, press Win + Alt + H to navigate the",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "voice typing menu"
        },
        "Follow the focus indicator. Try Tab to reach the microphone button and Space to activate it if focused. Confirm that Listening ends. If focus is unclear or you can’t stop independently, use your usual assistance for this trial and choose another control before you dictate work."
      ]
    },
    {
      label: "One turn",
      title: "Distinguish a pause from a stop",
      body: [
        "Return to the blank document. Start voice typing again. Wait for Listening, say “The path turns left,” pause and say “Stop listening.” Check both the microphone state and the words. A period at the end of the line tells you nothing about whether listening has ended.",
        {
          intro: "If you see the command in the document, stop from the menu first and remove the extra words. If a held shortcut is easier,",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " uses a different gesture. Hold its recording shortcut in a focused field, speak and release for insertion. Check the result in that field."
        }
      ]
    }
  ],
  cta: [
    "Leave the",
    "pointer parked.",
    "Try a new direction using only the keyboard and your voice. Finish with one sentence and a stopped microphone."
  ],
  related: [
    "A324",
    "A320"
  ]
};
