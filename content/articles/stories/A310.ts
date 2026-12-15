import type { StorySource } from "./types";

export const story310: StorySource = {
  id: "A310",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Google Chrome",
  headline: [
    "Voice typing in Chrome",
    "across websites"
  ],
  summary: "Use a website’s microphone for the task it offers. To enter text on another site, click its editable field and use desktop dictation, such as Win + H on Windows 11. Site permissions and the computer’s microphone controls are separate.",
  cover: {
    type: "decision-tree",
    title: "Which mic belongs here?",
    question: "Does the site offer dictation inside the editor you need?",
    yes: {
      label: "Use the editor’s mic",
      detail: "Allow that site if you trust it. Confirm editable words appear."
    },
    no: {
      label: "Try desktop input",
      detail: "Focus the field. Try Win + H on Windows 11 or a desktop dictation app."
    }
  },
  lead: "A microphone next to a search bar can run a search. It won’t necessarily put a paragraph into the form underneath.",
  chapters: [
    {
      label: "First tab",
      title: "Use a microphone the editor provides",
      body: [
        {
          intro: "In current desktop Chrome, open a Google document you can edit. Choose",
          link: "https://support.google.com/accessibility/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: ". Select the language, click the microphone and allow the site to use it. Say “Morning tours start outside.” Click the mic again to stop. Change “outside” to “upstairs” by hand. That edit proves you have text."
        },
        {
          intro: "If the site can’t hear you, inspect",
          link: "https://support.google.com/chrome/answer/2693767?hl=en-2",
          label: "Chrome’s microphone permission",
          outro: " for that site and the computer’s permission for Chrome. Avoid granting access to unrelated tabs."
        }
      ]
    },
    {
      label: "Second tab",
      title: "Enter a paragraph without a site mic",
      body: [
        {
          intro: "Open an unsent Gmail draft in another tab. Click in the body and press",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Win + H on Windows 11",
          outro: " while online. Say “Meet at the main stairs.” Stop the mic. Press Enter by hand. On the new line press Win + H again, wait for “Listening,” say “Bring your ticket” and stop the mic. Leave the recipient empty."
        },
        "A desktop tool uses its own microphone path. Gmail doesn’t need a site microphone grant just to accept that text. If you use Sensay instead, hold your shortcut in the focused field, release it and wait for the words before changing tabs. Hosted recognition sends audio over the network."
      ]
    },
    {
      label: "The field",
      title: "Find the boundary",
      body: [
        "If text works in the subject but fails in the body, type one letter in the body and undo it. If even the letter fails, check whether you’re viewing a message rather than editing a draft. If typing works, try a separate note and paste the two lines. Compare the line break after pasting."
      ]
    }
  ],
  cta: [
    "Return to",
    "the first tab.",
    "The corrected tour location should still be there, without either line of the email."
  ],
  related: [
    "A351",
    "A089"
  ]
};
