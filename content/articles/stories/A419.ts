import type { StorySource } from "./types";

export const story419: StorySource = {
  id: "A419",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Inside Sensay",
  headline: [
    "How we monitor speech recognition",
    "when the dashboard disagrees"
  ],
  summary: "Our speech dashboard shows service readiness, queued audio, traffic and errors. The success rate covers five minutes and the error count covers an hour. Check those windows before treating a green tile as evidence that nothing went wrong.",
  cover: {
    type: "mind-map",
    title: "Read a speech service dashboard",
    topic: "Parakeet service",
    branches: [
      {
        label: "Readiness",
        detail: "Six workers report ready. Six models are loaded."
      },
      {
        label: "Queue",
        detail: "Zero chunks and zero seconds of audio waiting in this snapshot."
      },
      {
        label: "Traffic",
        detail: "0.2 requests per minute over five minutes."
      },
      {
        label: "Errors",
        detail: "One error in the hour. The five-minute OK rate is 100%."
      }
    ]
  },
  lead: "One orange square in a row of green. On the left of it we have a perfect success rate. On the right we have zero rejected 503s and zero GPU errors. The orange square still says one.",
  chapters: [
    {
      label: "The window",
      title: "Can both readings be right?",
      body: [
        {
          image: "/blog/sensay-service-health.jpg",
          alt: "The Sensay speech service dashboard shows OK rate (5m) at 100% and Errors (1h) at 1.",
          caption: "The time ranges are printed above the numbers. The 25-minute uptime has a separate label."
        },
        "Imagine opening the board at 14:00. A failure at 13:47 could be inside the hour and outside the last five minutes. A success at 13:58 would fall inside both. Those times illustrate the windows. The screenshot doesn’t give us the time of the error.",
        {
          figure: {
            type: "comparison",
            title: "Compare the windows at 14:00",
            criterion: "Check",
            options: [
              {
                label: "OK rate (5m)"
              },
              {
                label: "Errors (1h)"
              }
            ],
            rows: [
              {
                label: "Displayed value",
                values: [
                  "100%",
                  "1"
                ]
              },
              {
                label: "Measure",
                values: [
                  "Share of requests marked OK",
                  "Count of errors"
                ]
              },
              {
                label: "Example at 13:47",
                values: [
                  "Outside the window",
                  "Inside the window"
                ]
              },
              {
                label: "Example at 13:58",
                values: [
                  "Inside the window",
                  "Inside the window"
                ]
              }
            ]
          }
        },
        "To investigate, first look for the affected time in the status history. Then check what each counter includes. A zero under GPU errors alone can’t tell us what caused the orange square."
      ]
    },
    {
      label: "The queue",
      title: "How much speech is waiting?",
      body: [
        "Two queues with four chunks each might contain four one-second pieces or four thirty-second pieces. Both counts would read four. The audio totals would read four seconds and two minutes respectively. Neither number tells you how long a particular person has waited.",
        "In the capture, both queue values are zero. That tells us about that instant. A brief backlog could have cleared before the screen was captured."
      ]
    },
    {
      label: "The work",
      title: "Look at what came in",
      body: [
        {
          image: "/blog/sensay-workload.jpg",
          alt: "Workload graphs show request sizes and separate series for chunks per minute and minutes of audio per minute.",
          caption: "The two traces in the lower right use different units. Look at their labels before comparing heights."
        },
        "For a burst of short phrases, check chunks per minute alongside minutes of audio per minute. To see which cards show activity over five minutes, switch to the per-GPU view. For the delay a writer felt between speaking and seeing text, even the server’s request timer covers only part of the trip."
      ]
    }
  ],
  cta: [
    "Move the",
    "clock forward.",
    "At 14:04, which window still contains the 13:58 success? Six minutes have passed. It’s still in the hour, outside the five minutes, and never an error."
  ],
  related: [
    "A418",
    "A420"
  ]
};
