import type { StorySource } from "./types";

export const story195: StorySource = {
  id: "A195",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Incident updates",
  headline: [
    "Dictate an incident update",
    "while the cause is unknown"
  ],
  summary: "Read the latest confirmed observation with its time. Say what users can and cannot do, what remains unknown and when you’ll report again. Keep the next update separate from any estimate of a fix.",
  cover: {
    type: "anatomy",
    title: "What readers can rely on",
    labels: [
      "Confirmed",
      "Still unknown",
      "Next message"
    ],
    examples: [
      {
        label: "Export delay",
        parts: [
          "At 09:10 UTC two test exports were still pending. Existing downloads opened.",
          "How many accounts are affected and when the queue will clear.",
          "The support lead will update this thread by 09:30 UTC."
        ]
      },
      {
        label: "Partial recovery",
        parts: [
          "At 09:25 UTC a new export finished. The two older jobs are still pending.",
          "Whether older requests will finish without intervention.",
          "The support lead will update this thread by 09:45 UTC."
        ]
      }
    ]
  },
  lead: "“Back in twenty minutes” could mean the person writing the message or the export service. A customer waiting for a file is likely to hear the second meaning.",
  chapters: [
    {
      label: "The timestamp",
      title: "Use a snapshot you can defend",
      body: [
        "Check the incident log and the current time. In this example, two test jobs had not finished at 09:10 UTC. You can open yesterday’s download. You have no evidence about every customer. Dictate those observations in a private, approved draft.",
        "Type the times from the log. Read the zone and each digit back to yourself. Check with the person who owns the next message before committing them to it.",
        {
          label: "First message for the status thread",
          template: "At 09:10 UTC two export requests in our test were still pending. We could open an existing download. We’re checking how many accounts are affected. We don’t have a recovery estimate yet. Our support lead will post here by 09:30 UTC."
        }
      ]
    },
    {
      label: "The next test",
      title: "Report the older jobs too",
      body: [
        "At 09:25 a new job finishes. The two older ones still have no files. The support lead can post the second example now, ahead of the promised 09:30 update. Confirm the new 09:45 deadline before including it.",
        "If nothing has changed, say which check you repeated and when you’ll return. Remove account details and private log excerpts before sharing an external version."
      ]
    }
  ],
  cta: [
    "Point to",
    "the promise.",
    "Underline the time a reader should come back for news. Does any sentence promise their export will be ready then?"
  ],
  related: [
    "A233",
    "A185"
  ]
};
