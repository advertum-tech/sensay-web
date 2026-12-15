import type { StorySource } from "./types";

export const story333: StorySource = {
  id: "A333",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Troubleshooting",
  headline: [
    "Voice to text not working?",
    "Try two fields"
  ],
  summary: "Dictate a short line into a blank note, then repeat it in the failing field. If only the original field fails, check that destination. If both are blank, check the microphone signal and look for a completed transcript before you change any settings.",
  cover: {
    type: "decision-tree",
    title: "What happened in a plain note?",
    question: "Did the spoken line appear in the note?",
    yes: {
      label: "Repeat in the original field",
      detail: "Only that field fails? Check editing access and focus. Both work? Try the original task again."
    },
    no: {
      label: "Try the original field",
      detail: "Works there? Change note editors. Both blank? No signal → check input. Saved text → check insertion. Audio without words → check recognition. No History view → try another allowed tool."
    }
  },
  lead: "A flashing mic tells you that something started. It doesn’t tell you whether the last word reached the application.",
  chapters: [
    {
      label: "Test one",
      title: "Leave the difficult field behind",
      body: [
        "Open a blank note and type a dot. Undo it so you know the area is editable. Use your usual dictation tool and say “Copper lid.” Stop, allow the result to finish and record exactly what appeared. Keep the same microphone, language and tool for the second test."
      ]
    },
    {
      label: "Test two",
      title: "Return to the original destination",
      body: [
        {
          intro: "Click in an editable draft in the problem app. Say “Copper lid” again and stop. If only this field fails, try typing one letter and undoing it. A read-only view needs editing access. For an editable box, follow",
          storyId: "A152",
          label: "the single-app checks"
        },
        "If the failing field is in Google Docs, check that you have editing access in that document. If both work, retry the original task once. If only the note fails, try a different plain editor before assuming the microphone has failed."
      ]
    },
    {
      label: "Both blank",
      title: "Find the last sign of progress",
      body: [
        {
          intro: "Watch the input meter for the selected microphone while you speak. If the level drops whenever you turn to the second screen, move the mic closer and repeat the line. If it stays flat, start with",
          storyId: "A043",
          label: "the input and mute checks"
        },
        {
          intro: "With a signal, look for a finished transcript if your app exposes one. A saved line means you can try",
          storyId: "A139",
          label: "recovering text from history"
        },
        {
          intro: "If a recording exists without usable words, follow the checks for",
          storyId: "A138",
          label: "recording and recognition"
        },
        "When your tool shows no history, an empty field alone can’t distinguish recognition from insertion. Check for an error message and try the same words in another permitted dictation tool before reinstalling anything."
      ]
    }
  ],
  cta: [
    "Keep one",
    "useful clue.",
    "Write down which field worked and the last sign you saw, from a moving meter to a completed transcript."
  ],
  related: [
    "A137",
    "A312"
  ]
};
