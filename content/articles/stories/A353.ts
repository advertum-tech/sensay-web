import type { StorySource } from "./types";

export const story353: StorySource = {
  id: "A353",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Running your own service",
  headline: [
    "What does self-hosted",
    "speech recognition guarantee?"
  ],
  summary: "Self-hosting tells you who operates the service you run. To say who can see audio or text, you also need to check where recognition actually happens, what the system keeps and which other services receive data.",
  cover: {
    type: "mind-map",
    title: "Questions for the person running the server",
    topic: "Your service",
    branches: [
      {
        label: "Operation",
        detail: "Who administers the machine and access to it?"
      },
      {
        label: "Recognition",
        detail: "If it forwards audio, who receives it?"
      },
      {
        label: "Records",
        detail: "What do logs, temporary files and backups contain?"
      },
      {
        label: "Other actions",
        detail: "Where do retries and user reports go?"
      }
    ]
  },
  lead: "A theater company runs a speech server for rehearsal notes. The director wants to tell the cast, “Only our company receives the recordings.” What would the person running that server need to check before agreeing?",
  chapters: [
    {
      label: "The server",
      title: "Find the last recipient",
      body: [
        "Ask the operator to trace a made-up cue such as “Raise the blue curtain.” An entry in the company’s request log establishes that its service received a request. Look at the configured recognition provider too. If the service forwards audio to a recipient outside the company, that company-only claim fails. A second server run solely by the theater could still fit the promise. Follow the route until you’ve accounted for the final recipient.",
        "If the model runs on the company machine, ask who administers it and its backups. Check for stored recordings, transcripts and diagnostic samples separately. Ask when each copy expires and who can retrieve it. A log of timings alone would answer none of those questions."
      ]
    },
    {
      label: "Beyond recognition",
      title: "Check a separate action",
      body: [
        "Take a real client example. In Sensay for Mac 0.3.1, the Local setting selects a server for recognition. If a user submits a mistake report for an eligible entry, the app sends the recording and recognized text to the Sensay API, even with Local selected. Clicking “Report a mistake in the text” starts the submission without another confirmation. Leave that button alone while reviewing the setup.",
        "A team might be able to confirm “Our server runs the model for routine dictation.” That narrower statement still leaves reports, backups and access to be documented."
      ]
    }
  ],
  cta: [
    "Finish the",
    "sentence.",
    "Write “We run…” and name the component you control. Under it, list any recipients or retention periods the operator couldn’t confirm."
  ],
  related: [
    "A049",
    "A338"
  ]
};
