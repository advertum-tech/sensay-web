import type { StorySource } from "./types";

export const story173: StorySource = {
  id: "A173",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Short replies",
  headline: [
    "Is a short reply",
    "worth dictating?"
  ],
  summary: "Compare the effort from an empty field to a checked reply. If reaching for the shortcut and fixing the result take longer than typing, stay with the keyboard. For a short but awkward sentence, try both ways before setting a rule.",
  cover: {
    type: "decision-tree",
    title: "Does the shortcut save a step?",
    question: "Do setup and corrections alone take longer than typing the entire reply?",
    yes: {
      label: "Type it",
      detail: "Keep a one-word reply or exact code on the keyboard."
    },
    no: {
      label: "Test the whole reply",
      detail: "Include speaking, waiting and checking. Keep the easier reliable method."
    }
  },
  lead: "You’ve already typed the first letter of “Thanks” before you remember the dictation shortcut. Switching now means stopping a task you’re almost done with.",
  chapters: [
    {
      label: "A personal cutoff",
      title: "Include the trip to the microphone",
      body: [
        "Pick a harmless line you often send, such as “I’ll bring the spare stand.” In a blank draft, time typing it from your usual hand position through the final check. Clear the draft. Repeat with dictation, including the shortcut, the wait for text and any repairs.",
        "Start with dictation on the next pair of attempts to reduce the advantage of going second. If it’s a tie, try the method that feels more comfortable. You don’t owe the microphone a minimum number of words."
      ]
    },
    {
      label: "The awkward exception",
      title: "Look at the characters",
      body: [
        "An address with a plus sign may be quicker to copy accurately than to speak and repair. Keep passwords out of this exercise. Use your normal password manager or private entry method.",
        "Now expand “Thanks” into an explanation of where you left the spare stand. With the same effort to start, you have more prose to show for it. Repeat the comparison before deciding which way to finish."
      ]
    }
  ],
  cta: [
    "Pick two",
    "replies.",
    "Keep one word and one full sentence on your test card. Write the easier method next to each, even if they differ."
  ],
  related: [
    "A163",
    "A374"
  ]
};
