import type { StorySource } from "./types";

export const story338: StorySource = {
  id: "A338",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Audio destinations",
  headline: [
    "Where does a dictation app",
    "send your audio?"
  ],
  summary: "Check which service will be selected when the app sends your recording. Recognition can run on your device, on a server you point to or at a provider. Follow any forwarding beyond the first address and check retries and reports separately.",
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
        "Suppose you used your own server yesterday and selected a hosted service today. In this Mac version, “Transcribe again” uses the currently selected service. That choice applies when the request leaves the queue. A service change can also redirect recordings still waiting to go out. Check for pending work before switching and skip the retry if the new destination is unsuitable.",
        {
          intro: "Reporting a mistake is another action with its own destination. See",
          storyId: "A353",
          label: "what a self-hosted setup covers",
          outro: " before you submit anything."
        }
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
