import type { StorySource } from "./types";

export const story041: StorySource = {
  id: "A041",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Mac troubleshooting",
  headline: [
    "Mac Dictation stopped working?",
    "Try a blank note first"
  ],
  summary: "Try Apple Dictation in a new editable note. If it works there, check the original document and cursor. If both fail, check Keyboard → Dictation for regular Dictation, or Accessibility → Voice Control if that feature is on. Check the active feature’s language and microphone.",
  cover: {
    type: "decision-tree",
    title: "Does built-in dictation work outside the document?",
    question: "Can you dictate a complete line in a new note on the same Mac?",
    yes: {
      label: "Yes, in Notes",
      detail: "Check edit access and the cursor in the original document. Try a short line there."
    },
    no: {
      label: "No usable line",
      detail: "Check language and mic in Keyboard for Dictation or Accessibility for active Voice Control."
    }
  },
  lead: "You’ve put a cursor in a document somebody shared with you. Or was that a text selection? Selecting a sentence in a read-only document can look a lot like preparing to edit it.",
  chapters: [
    {
      label: "Control test",
      title: "Make a fresh entry",
      body: [
        "Save your draft. Open a new note in Notes and type “Lighting.” Press Return. With Apple Dictation enabled, use the shortcut shown under System Settings → Keyboard → Dictation. Wait for the listening indicator, say “Move the floor lamp” and press Escape to finish.",
        {
          intro: "If Voice Control is already on, it handles dictation. Use its",
          link: "https://support.apple.com/en-euro/guide/mac-help/mh40719/27/mac/27",
          label: "Dictation mode",
          outro: " for this test instead of starting another listener."
        }
      ]
    },
    {
      label: "Words in Notes",
      title: "Check the shared document",
      body: [
        "Return to the original document. Look for an editing mode and permission to change the text. If you have access, type and remove one harmless character in an appropriate spot. Then dictate a different line there.",
        "If you only have viewing access, ask for edit access or keep the proposed change in a note. Installing another dictation app won’t give you permission to edit."
      ]
    },
    {
      label: "No words in Notes",
      title: "Watch what responds",
      body: [
        "With Voice Control off, check that Dictation is enabled in Keyboard settings. Verify the shortcut, language, region and microphone there.",
        {
          intro: "With Voice Control on, open System Settings → Accessibility → Voice Control. Check the language and microphone in",
          link: "https://support.apple.com/en-mk/guide/mac-help/mchl9899c8a5/mac",
          label: "Voice Control settings",
          outro: " and confirm you’re in Dictation mode."
        },
        "For either feature, test the physical input separately. Under Sound → Input, select the intended device and watch the input level as you speak.",
        {
          intro: "",
          link: "https://support.apple.com/en-gb/guide/mac-help/mchlc480652b/27/mac/27",
          label: "Apple’s troubleshooting guide",
          outro: " also covers background noise and network requirements. Where a connection is needed, confirm it’s available. Change one thing and repeat in the same note."
        }
      ]
    }
  ],
  cta: [
    "Try another",
    "lamp.",
    "Say “Move the desk lamp.” Look for desk in the new line so you can tell it from the previous attempt."
  ],
  related: [
    "A039",
    "A043"
  ]
};
