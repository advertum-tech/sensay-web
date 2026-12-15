import type { StorySource } from "./types";

export const story222: StorySource = {
  id: "A222",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Engineering decisions",
  headline: [
    "Dictate an architecture",
    "decision record"
  ],
  summary: "Start with the constraint that forced the choice. Dictate the alternatives you considered, the decision and the cost the team accepted. Mark the status explicitly so a proposal cannot pass for an approved design.",
  cover: {
    type: "mind-map",
    title: "Why reports run in a queue",
    topic: "Report generation",
    branches: [
      {
        label: "Constraint",
        detail: "Large reports exceed the request window."
      },
      {
        label: "Alternative",
        detail: "Keep the request open. The gateway limit still applies."
      },
      {
        label: "Decision",
        detail: "Queue the report and give the requester a job reference."
      },
      {
        label: "Consequence",
        detail: "The caller now needs a way to check progress."
      }
    ]
  },
  lead: "A year after the team replaced a download button, a new engineer asks why the interface has a list of pending reports. The ticket says “Added a queue.” The reason vanished when the original discussion closed.",
  chapters: [
    {
      label: "The constraint",
      title: "Say why the simpler version failed",
      body: [
        "In this example, the gateway allows 30 seconds. A representative report takes 45. Verify the figures against your own test before recording a real decision. If the team has discussed a queue but hasn’t agreed, label the record Proposed.",
        {
          intro: "A short",
          link: "https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/faq.html",
          label: "architecture decision record",
          outro: " can preserve the reasoning without reproducing the entire conversation. Start the microphone in a new draft and explain the rejected option in the words its supporter would recognize."
        }
      ]
    },
    {
      label: "The decision",
      title: "Keep the cost with the benefit",
      body: [
        {
          label: "Example from a team that decided",
          template: "Status — Accepted by the reporting team on 4 April.\nContext — The gateway allows 30 seconds. Our sample report took 45.\nAlternative — A direct download is simpler, but keeping this request open exceeds the gateway limit.\nDecision — Queue generation and return a job reference immediately.\nConsequences — Callers must check progress. We must expose failures and expire old results.\nEvidence — [link to the timed run and gateway setting]\nDiscussion — [link to the team decision]"
        },
        "The “Consequences” line changes the work estimate. A design that records only successful downloads leaves a user waiting indefinitely when a job fails. Add a link to the evidence and the decision discussion in your actual record."
      ]
    }
  ],
  cta: [
    "Remove the",
    "time limit.",
    "Would you still choose a queue if a direct download completed in two seconds? The record should tell a future reviewer which assumption to revisit."
  ],
  related: [
    "A223",
    "A191"
  ]
};
