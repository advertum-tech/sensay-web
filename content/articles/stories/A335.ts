import type { StorySource } from "./types";

export const story335: StorySource = {
  id: "A335",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Daily use",
  headline: [
    "Before you rely on dictation,",
    "rehearse a failed insertion"
  ],
  summary: "Save a practice draft outside the destination and rehearse finishing the job when direct dictation fails. Check that you can retrieve, correct and transfer the text yourself. If you can only save it, plan how someone will complete the handoff.",
  cover: {
    type: "decision-tree",
    title: "A field won’t accept dictation",
    question: "Can you save and reopen the text using controls you can reach?",
    yes: {
      label: "Test the handoff",
      detail: "Transfer a copy into an editable practice field and check it appears once."
    },
    no: {
      label: "Keep another route",
      detail: "Use your established input method or arrange help before depending on dictation."
    }
  },
  lead: "A daily mileage report may have room for a detailed explanation. Suppose that at closing time the report is locked. The most useful feature of your writing setup is now the ability to keep your paragraph until tomorrow.",
  chapters: [
    {
      label: "The backup",
      title: "Rehearse with the report closed",
      body: [
        "Use an approved editor you can save and reopen. Dictate “The detour began at Pine Street.” Stop, correct “Pine” to “Oak” and save the document. Close it and reopen it using the same controls you’d have available during a normal shift. Find the corrected street.",
        {
          intro: "If the original sentence never arrived, look for an existing copy. On macOS and Linux,",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " lets you copy a transcript from history if one is present. Save it in the editor and make the correction there. A missing entry leaves you without that recovery route."
        }
      ]
    },
    {
      label: "The destination",
      title: "Count the copies after transfer",
      body: [
        "Use a safe practice version of the report. If the field is editable, check for any delayed insertion first. Copy the saved sentence and paste only if needed. Confirm “Oak Street” appears once. If you can’t select, paste or edit with your regular controls, try an accessible alternative before the next shift.",
        "If the report stays locked, retain your saved copy and follow the team’s process for requesting access or handing off the entry. A saved explanation still leaves the report unfinished. Record who can take it and when."
      ]
    }
  ],
  cta: [
    "Reopen the",
    "detour note.",
    "Find “Oak” without using the dictation app. If you see “Pine,” your backup predates the correction."
  ],
  related: [
    "A318",
    "A144"
  ]
};
