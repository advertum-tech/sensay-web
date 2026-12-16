import type { StorySource } from "./types";

export const story366: StorySource = {
  id: "A366",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Choosing a tool",
  headline: [
    "When is a dictation app",
    "worth installing?"
  ],
  summary: "Keep built-in dictation if it puts each note in the right field. If switching the microphone on and off slows you down, try a held shortcut. For work without a connection, test a local model first.",
  cover: {
    type: "decision-tree",
    title: "Is a new tool worth a trial?",
    question: "Does the same obstacle keep interrupting a task you frequently dictate?",
    yes: {
      label: "Compare one change",
      detail: "Try the same task with the alternative. Count the steps it removes and any new ones it adds."
    },
    no: {
      label: "Keep your setup for now",
      detail: "For occasional friction, try a simpler workaround. Treat an essential blocked task separately."
    }
  },
  lead: "At closing time a bike rental desk enters a short note for every returned bicycle. One employee types a scratch note, then copies the same phrase into several records. A second employee has to describe different damage on every bike.",
  chapters: [
    {
      label: "One phrase",
      title: "First remove the repetition",
      body: [
        "For a row of bikes that all came back clean, type “Returned clean” once. Where the rental system permits it, paste that phrase into each relevant record and check the bike number. If that solves the delay, installing another app gives you little to test."
      ]
    },
    {
      label: "Different damage",
      title: "Find the step that repeats",
      body: [
        "Now take three practice records. Give one a bent front basket, another a missing bell and the third a torn saddle. With the built-in tool, try speaking directly into each damage field. Count how often you need a scratch note and a transfer. Include any corrections.",
        "If direct entry works, you already have a solution. If the field is locked, the next step is getting edit access. Neither result calls for a new microphone tool."
      ]
    },
    {
      label: "The trial",
      title: "Make the alternative earn its setup",
      body: [
        {
          intro: "Suppose the problem is moving between the microphone control and the records. On a compatible computer with approval, try",
          link: "https://www.sensay.app/facts",
          label: "Sensay’s recording shortcut",
          outro: ". Hold to dictate and release over the damage field. Check permissions and stay connected for hosted recognition.",
        },
        "Repeat the same three cases. A tool that eliminates a transfer but adds a correction to every entry may save little. For an essential one-off task you cannot complete at all, judge the alternative by whether it makes that task possible.",
        {
          intro: "If the problem is a dead zone in the bike shed, compare",
          storyId: "A355",
          label: "tools that run offline",
          outro: ". Download a model in Handy before your shift. Try “missing bell” without a connection in a local note. If the inventory system itself needs internet, a new dictation app won’t make the record available.",
        },
      ]
    }
  ],
  cta: [
    "Check the",
    "bike numbers.",
    "Match each defect to its original bike. A faster routine is worth keeping only if the right records survived the test."
  ],
  related: [
    "A002",
    "A328"
  ]
};
