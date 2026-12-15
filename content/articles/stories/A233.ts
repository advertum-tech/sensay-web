import type { StorySource } from "./types";

export const story233: StorySource = {
  id: "A233",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Postmortems",
  headline: [
    "Dictate an incident postmortem",
    "from a verified timeline"
  ],
  summary: "Read the evidence in time order before explaining a cause. Separate the event that triggered the failure from any gaps in the explanation. Give each follow-up an owner and an observable result.",
  cover: {
    type: "flowchart",
    title: "Why labels stopped printing",
    steps: [
      {
        label: "Check the clock",
        detail: "At 09:02 the printer logged an empty roll. At 09:04 the app update began."
      },
      {
        label: "Test a theory",
        detail: "The update came too late to explain the first empty-roll event."
      },
      {
        label: "Look for recovery",
        detail: "At 09:12 a new roll went in. At 09:13 the first label printed."
      },
      {
        label: "Assign the gap",
        detail: "Sam will test whether an empty roll alerts the desk before the next shift."
      }
    ]
  },
  lead: "“We shipped an update and the printer stopped.” The warehouse team remembers both events clearly. The order changes once somebody lays the device log beside the deployment record.",
  chapters: [
    {
      label: "The evidence",
      title: "Make one recording without the word “because”",
      body: [
        "Use the same time zone and check that the clocks agree. In this example both logs use UTC. Dictate the source with each time, including the first failed print and the first successful one.",
        {
          label: "Postmortem excerpt",
          template: "Impact — The packing desk could not print labels for 11 minutes. All times are UTC.\n09:02 — The printer log shows the first failed job and an empty-roll error. The operator confirmed the roll was empty.\n09:04 — The deployment log shows the app update began after the first failure.\n09:12 — The operator’s shift notes record the roll change.\n09:13 — The printer log shows the first successful label after the change.\nOpen question — Did the desk receive a warning?\nFollow-up — Before the next shift, Sam will simulate an empty roll on the test printer and record whether a warning reaches the test desk."
        }
      ]
    },
    {
      label: "The explanation",
      title: "Give the rejected theory a line",
      body: [
        "Add the deployment record to the timeline. The update started at 09:04, two minutes after the first failure. That rules it out as the initial trigger. The sequence alone tells you little about what happened to the warning.",
        "Keep the test result separate from the historical record. A warning delivered tomorrow would show that the test path works tomorrow. You’d still need evidence from the incident to say who received a warning then."
      ]
    }
  ],
  cta: [
    "Move the",
    "update earlier.",
    "Suppose it started at 08:59. Strike the sentence that rules it out by timing. What evidence still supports the empty roll?"
  ],
  related: [
    "A195",
    "A232"
  ]
};
