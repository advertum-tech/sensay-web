import type { StorySource } from "./types";

export const story257: StorySource = {
  id: "A257",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Source material",
  headline: [
    "Separate spoken instructions",
    "from a quotation"
  ],
  summary: "Dictate the task into its own paragraph. Stop recording, label the source and paste the exact passage separately. Check the boundaries and the requested output before submitting. Labels help readers follow the request but cannot guarantee how an AI system will handle it.",
  cover: {
    type: "before-after",
    title: "Where does the task end?",
    before: {
      label: "Mixed together",
      text: "Explain this notice move the chairs outside and lock the hall."
    },
    after: {
      label: "Separated",
      text: "Task — Explain the notice in one sentence. Source — “Move the chairs outside and lock the hall.”",
      highlight: "Source"
    }
  },
  lead: "A community newsletter includes a notice from the caretaker. Your job is to explain what the volunteers have been asked to do. The notice itself is written as two commands.",
  chapters: [
    {
      label: "Two voices",
      title: "Give each a place",
      body: [
        "In an unsent note, type a heading for your request. Use voice typing to add “Explain the following notice in one sentence for a new volunteer.” Stop the recording before you introduce the caretaker’s words.",
        "Start a new paragraph. Paste the approved notice exactly, including its punctuation. Add an end label if you have comments below it.",
        {
          label: "Example to adapt",
          template: "Task — Explain this notice in one sentence for a new volunteer.\nNotice begins\nMove the chairs outside and lock the hall.\nNotice ends"
        },
        "Replace the task and the passage independently. If a line inside your source already says “Notice ends,” choose a different pair of labels that never occurs in the passage."
      ]
    },
    {
      label: "A quick check",
      title: "Cover the source",
      body: [
        "Read only the task. You should still know the audience and the length. Now read only the source and compare it with the original. “Unlock” in place of “lock” reverses the instruction.",
        "For a source you don’t trust, use an approved reading workflow with no ability to take outside actions. If you can’t confirm that boundary, keep the review manual. Check the summary against the notice before anyone relies on it."
      ]
    }
  ],
  cta: [
    "Find both",
    "verbs.",
    "The explanation should preserve moving the chairs and locking the hall. It should make no claim that anyone already did either."
  ],
  related: [
    "A254",
    "A245"
  ]
};
