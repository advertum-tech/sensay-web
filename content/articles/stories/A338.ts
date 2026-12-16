import type { StorySource } from "./types";

export const story338: StorySource = {
  id: "A338",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Audio destinations",
  headline: [
    "Where does a dictation app",
    "send your audio?"
  ],
  summary: "In Sensay for Mac 0.3.1, dictation and retries use the speech service selected when the request goes out. Reporting a mistake sends the saved recording and text to Sensay, even if you chose Local for dictation.",
  cover: {
    type: "architecture",
    title: "One possible route for hosted recognition",
    from: {
      label: "Desktop app",
      detail: "Records your speech using the active microphone.",
      icon: "desktop"
    },
    to: {
      label: "Speech service",
      detail: "Receives audio for recognition and may use another processor.",
      icon: "server"
    },
    request: "Recorded audio",
    response: "Recognized words"
  },
  lead: "A laptop is on your desk. The microphone is plugged into it. The words appear on it. None of those observations tells you which computer heard the recording.",
  chapters: [
    {
      label: "For this take",
      title: "Name the destination",
      body: [
        "Look in your dictation app for the active speech service or recognition mode. Check its description for the words “on device,” a server address or a named provider. Record the mode before you speak. A setting you see today can’t settle where last Tuesday’s take went.",
        {
          figure: {
            type: "mind-map",
            title: "Three routes to verify",
            topic: "Recognition",
            branches: [
              {
                label: "On device",
                detail: "Confirm the model runs on this computer for this task."
              },
              {
                label: "Your server",
                detail: "Identify the machine and check whether it forwards audio."
              },
              {
                label: "Provider",
                detail: "Find the service and its processing disclosures."
              }
            ]
          }
        },
        "For example, in Sensay for Mac 0.3.1, Sensay Whisper and Sensay Parakeet send the recording to the Sensay API. Local uses the address you supply. A server at 127.0.0.1 receives the request on the same Mac. It could still call another service. Check with whoever runs it."
      ]
    },
    {
      label: "One more trip",
      title: "What if you try again?",
      body: [
        {
          figure: {
            type: "comparison",
            title: "Three audio routes in Sensay for Mac 0.3.1",
            criterion: "Action",
            options: [{ label: "What triggers it" }, { label: "First recipient" }],
            rows: [
              {
                label: "Dictate",
                values: [
                  "Release the recording key. The app checks the service when dispatching the take.",
                  "Sensay API for hosted modes, or your configured server for Local.",
                ],
              },
              {
                label: "Transcribe again",
                values: [
                  "Retry a saved recording in History. The current service applies when the request goes out.",
                  "The service selected at dispatch, even if a different one handled the original.",
                ],
              },
              {
                label: "Report a mistake",
                values: [
                  "Clicking the report control submits the saved audio, text and request details immediately.",
                  "Sensay API, including when recognition is set to Local.",
                ],
              },
            ],
          },
        },
        {
          intro: "Suppose yesterday’s take used your server and today you chose hosted recognition. Check the queue before you",
          storyId: "A348",
          label: "switch services",
          outro: ". The new destination can apply to a waiting recording as well as a retry. Skip the retry if that destination is unsuitable.",
        },
        {
          intro: "Read",
          storyId: "A343",
          label: "what a mistake report sends",
          outro: " before clicking. On this Mac version the action immediately sends the saved recording and text to the Sensay API, even in Local mode. There’s no preview. An accepted report stores the audio separately from your Mac’s history.",
        },
      ]
    }
  ],
  cta: [
    "Draw one",
    "route.",
    "Draw an arrow from the current mode to its first recipient, then another to any further processor. If the last step is unknown, leave it marked unknown. You can do this without dictating anything."
  ],
  related: [
    "A339",
    "A145"
  ]
};
