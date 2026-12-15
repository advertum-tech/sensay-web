import type { StorySource } from "./types";

export const story075: StorySource = {
  id: "A075",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Safari forms",
  headline: [
    "Dictate into a Safari form",
    "one field at a time"
  ],
  summary: "On a Mac, click in an editable field in Safari and start Mac Dictation. Stop before changing fields. Test the title and the body separately, especially when the page loads a second editor inside the form.",
  cover: {
    type: "decision-tree",
    title: "Inside the body editor",
    question: "Does a short test phrase land where the caret is blinking?",
    yes: {
      label: "Check the layout",
      detail: "Stop Dictation, add a break and verify both lines in preview."
    },
    no: {
      label: "Check typing",
      detail: "Type one letter and undo. If only typing works, try a permitted paste from TextEdit."
    }
  },
  lead: "An event form has a one-line heading, a location and a description with a formatting toolbar. The page highlights the description box, yet every word you say keeps getting added to the location.",
  chapters: [
    {
      label: "A safe draft",
      title: "Find the caret",
      body: [
        {
          intro: "Use an unsent practice draft where changes are safe to save. Start with the title. Click in it, use the",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Mac Dictation shortcut",
          outro: ", say “Garden tour” and stop. Check that the title contains only those two words."
        },
        "Click inside the writing area below the toolbar. Some editors sit inside a separate frame. Type a single x. If the x lands in the location, undo it there once. Click directly beside the body’s first letter or placeholder and type a fresh x. Undo each test letter once where it landed. Proceed only if you saw it inside the body. Otherwise check whether you are in preview or need edit access."
      ]
    },
    {
      label: "Two lines",
      title: "Test a real break",
      body: [
        "Dictate “Meet at the gate” and stop. In the multiline body use its line-break control or press Return if that creates a paragraph there. Dictate “Bring boots” and stop. Avoid Return in the single-line title where it could submit the form."
      ]
    },
    {
      label: "The fallback",
      title: "Check what survived",
      body: [
        "If typing works but speech lands elsewhere, stop Dictation and restore the affected field to its original value. Dictate both lines in TextEdit. Paste them into the body if the site permits it. Use the form’s preview if available. A pasted break can collapse into a space. Restore it using the editor’s own controls."
      ]
    }
  ],
  cta: [
    "Read from",
    "top to bottom.",
    "The title should say “Garden tour”, the location should be unchanged and the two directions should appear on separate lines."
  ],
  related: [
    "A140",
    "A407"
  ]
};
