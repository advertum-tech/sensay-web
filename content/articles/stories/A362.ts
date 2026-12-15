import type { StorySource } from "./types";

export const story362: StorySource = {
  id: "A362",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Feedback while speaking",
  headline: [
    "Streaming or record first?",
    "When the words appear"
  ],
  summary: "Streaming recognition can offer text while you speak. A record-then-transcribe tool waits for the take to end before processing it. Either way, confirm when your app puts editable words into the document. A preview can still change.",
  cover: {
    type: "comparison",
    title: "Watch the same sentence twice",
    criterion: "Check",
    options: [
      {
        label: "Streaming with a preview"
      },
      {
        label: "Record then transcribe"
      }
    ],
    rows: [
      {
        label: "During speech",
        values: [
          "A partial line may appear",
          "The app captures the take"
        ]
      },
      {
        label: "After a pause",
        values: [
          "Earlier words may change",
          "A pause may still be part of the recording"
        ]
      },
      {
        label: "Time to edit",
        values: [
          "When final words reach the field",
          "When the returned text reaches the field"
        ]
      }
    ]
  },
  lead: "“Book the suite” looks perfectly plausible until you finish saying “sweet potato stand for Saturday.” A moving line can tell you the microphone is listening while giving you a very good reason to keep your hands off the keyboard.",
  chapters: [
    {
      label: "Two surfaces",
      title: "Where did you see the words?",
      body: [
        "Use an unsent draft and dictate the whole market request. Pause after “sweet” without ending the recording. Notice whether the app shows text in a floating window, inside the draft or nowhere yet. Finish “potato stand for Saturday” and end the take.",
        "Check the draft again. Does it contain one complete request you can edit? If you only saw words after stopping, you’ve learned about the interface. A hidden stream could look exactly the same."
      ]
    },
    {
      label: "An editing choice",
      title: "Try a longer pause",
      body: [
        {
          intro: "Repeat with a longer pause. If it splits the request, see whether the second part joins the first correctly. The",
          link: "https://docs.cloud.google.com/speech-to-text/docs/reference/rest/v2/StreamingRecognitionResult",
          label: "Google Speech API",
          outro: " is one example of a service that distinguishes provisional results from final ones for a portion of speech."
        },
        {
          intro: "For long thoughts, choose a visible preview if it helps you keep your place. If you prefer finishing a short line before reading it, try the hold, speak and release routine in",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ". Check the returned words in the field."
        }
      ]
    }
  ],
  cta: [
    "Change the",
    "booking.",
    "Replace Saturday with Sunday in the finished draft. A date you can edit there is more useful than one you saw only in a preview."
  ],
  related: [
    "A361",
    "A142"
  ]
};
