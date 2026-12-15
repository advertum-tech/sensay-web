import type { StorySource } from "./types";

export const story373: StorySource = {
  id: "A373",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Model choices",
  headline: [
    "Does a dictation app need",
    "a long list of models?"
  ],
  summary: "Keep a second speech model in your routine if it solves a recurring problem well enough to justify switching. If you can’t name that problem, pick a reliable default and leave the rest of the menu alone.",
  cover: {
    type: "decision-tree",
    title: "When is a second option worth keeping?",
    question: "Does another model reliably help a recurring task?",
    yes: {
      label: "Check the cost",
      detail: "Try switching there and back. Keep it if the benefit survives that extra step."
    },
    no: {
      label: "Stay with one",
      detail: "Revisit the menu when you can show a recurring failure."
    }
  },
  lead: "A recipe editor has a menu of twelve speech models and a recurring annoyance. When she dictates French ingredient names, she spends the next minute hunting for accents. Should she start at the top and work through all twelve?",
  chapters: [
    {
      label: "One challenger",
      title: "Give the spare model a job",
      body: [
        "Choose one alternative that supports French. Use two ordinary ingredient lines, including “crème fraîche” and “pâte brisée.” Save the intended spellings. Read each line with the usual model and the alternative, using the same language setting if both allow it. Repeat in reverse order.",
        "If both versions miss the same accent, changing models hasn’t fixed the problem. A saved ingredient list may be cheaper to reuse. If a language setting fixed both, keep the simpler setup."
      ]
    },
    {
      label: "Back to English",
      title: "Count the return trip",
      body: [
        "Suppose the alternative usually gets both names right. Start a separate trial on your usual model. Switch to the alternative for the French lines, then back to the usual one for an English instruction about chilling the dough. Time both switches and any corrections. If each switch takes six seconds, saving eight seconds of edits still costs four seconds overall.",
        "For one French term a week, pasting it from the recipe index may still be easier. For a whole morning of French copy, switching once at the start and once at the end might earn its place."
      ]
    }
  ],
  cta: [
    "Name your",
    "exception.",
    "Finish “I switch when…” with a task you actually did this month. Leave the line blank if your default handled everything."
  ],
  related: [
    "A048",
    "A378"
  ]
};
