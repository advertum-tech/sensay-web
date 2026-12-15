import type { StorySource } from "./types";

export const story344: StorySource = {
  id: "A344",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Company devices",
  headline: [
    "Can you dictate confidential work",
    "on a company computer?"
  ],
  summary: "Use dictation for restricted material only when your organization allows that data class, tool, account and processing route together. If the scope is unclear, keep the content out of the microphone and use the approved writing method.",
  cover: {
    type: "decision-tree",
    title: "A restricted report",
    question: "Does the approval cover this data, tool, account and route?",
    yes: {
      label: "Check the setup",
      detail: "Match the active settings and destination. Use a private space and a harmless test first."
    },
    no: {
      label: "Keep the mic off",
      detail: "Use an approved input method. Ask the policy owner about the missing permission without sending the report."
    }
  },
  lead: "A team uses voice input for cafeteria notices. This afternoon you have to draft an unreleased staffing report. The same laptop and the same editor are on the desk. The document carries a different handling label.",
  chapters: [
    {
      label: "The list",
      title: "Find the scope of approval",
      body: [
        "Read the internal handling rule for that label. Look up the exact voice feature in your company’s approved software list. Check the managed account, whether speech may leave the device and whether any cleanup service receives the draft.",
        "An entry for the document editor alone may tell you nothing about its microphone button. If you cannot match all four, type in the approved workspace if policy permits. Keep report details out of the support ticket.",
        {
          label: "Ask the policy owner",
          template: "Does our approval for [feature] in [managed account] cover [classification] with [processing destination]? Is optional rewriting included? Which workspace may hold the resulting draft?"
        }
      ]
    },
    {
      label: "The room",
      title: "Check what a menu cannot show",
      body: [
        "With permission in place, confirm the active account and mode. Close any unapproved capture tools. In a private room, open an empty practice document in the approved workspace and say “The cafeteria opens at eight.”",
        "Stop input. Check where the words landed, whether another history entry appeared and which account owns the file. If an unexpected copy shows up, report the behavior with the practice sentence and wait for guidance."
      ]
    },
    {
      label: "A change of plan",
      title: "Keep the existing draft",
      body: [
        "If the private room is booked, finish by keyboard where that is allowed. Headphones let you hear privately. People at the next desk can still hear you speak."
      ]
    }
  ],
  cta: [
    "Check the",
    "handling label.",
    "Find the approval that covers the staffing report itself. A match for cafeteria notices alone leaves the microphone off."
  ],
  related: [
    "A355",
    "A253"
  ]
};
