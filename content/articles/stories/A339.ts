import type { StorySource } from "./types";

export const story339: StorySource = {
  id: "A339",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-19T20:20:00Z",
  topic: "Comparing data flows",
  headline: [
    "Local or cloud dictation?",
    "What changes for your data"
  ],
  summary: "With on-device recognition, the model can process speech on your computer. With cloud recognition, a remote service receives audio. Compare what happens to the original recording, the transcript and the document separately. Cloud apps such as Wispr Flow and Typeless can also keep audio on your computer for retries, and a retry sends it to the service again.",
  cover: {
    type: "comparison",
    title: "One shopping list, two recognition modes",
    criterion: "Check",
    options: [
      {
        label: "On this device"
      },
      {
        label: "Cloud service"
      }
    ],
    rows: [
      {
        label: "Recognition",
        values: [
          "A model runs on your computer.",
          "Audio travels to a provider for recognition."
        ]
      },
      {
        label: "Recording",
        values: [
          "Check local files and any later transfers.",
          "Check both local copies and provider retention."
        ]
      },
      {
        label: "Written words",
        values: [
          "Check history and note sync.",
          "Check provider records, history and note sync."
        ]
      }
    ]
  },
  lead: "You turn off cloud recognition, dictate “buy a birthday candle” and find the surprise on a shared tablet five minutes later. Did your new recognizer send the recording to someone else?",
  chapters: [
    {
      label: "Hold the destination still",
      title: "Account for the visible copy",
      body: [
        "Imagine the shopping list syncs with the household. Even if speech recognition happened entirely on the laptop, the notes app could still deliver the written reminder to the tablet. Seeing those words tells you that the text got there. It doesn’t tell you how the speech was processed.",
        "Now map the same note in two cloud apps. We read Wispr Flow and Typeless documentation on December 19, 2026. We didn’t run either app, so these are the places to check, not observed results.",
        {
          intro: "In Wispr Flow,",
          link: "https://wisprflow.ai/data-controls",
          label: "transcription always happens in the cloud",
          outro: ". Flow also uses the name of the app you’re dictating in and the text around the cursor. A setting called Dictation Cloud Storage decides whether Wispr keeps transcripts, audio and history on its servers. The page doesn’t state its default, so open Flow’s settings and note whether it’s on before you dictate private notes."
        },
        {
          intro: "On the laptop, Flow’s History keeps the audio so you can",
          link: "https://docs.wisprflow.ai/articles/2503460374-retry-failed-transcriptions",
          label: "retry a failed transcription",
          outro: ". If the connection drops while you speak, recording continues. Retry needs a connection and sends that saved audio for transcription again. It works only on the computer you recorded on. If local storage is turned off, no audio is saved for recovery."
        },
        {
          intro: "Clearing Flow’s History on the laptop",
          link: "https://docs.wisprflow.ai/articles/4465314211-delete-transcripts-and-history-in-wispr-flow",
          label: "doesn’t remove copies",
          outro: " already uploaded to the cloud. Check the cloud storage setting separately."
        },
        {
          intro: "Typeless also",
          link: "https://www.typeless.com/data-controls",
          label: "transcribes in the cloud",
          outro: ". It sends your audio with limited context, such as the app you’re using and relevant text in it. Typeless says the server discards both once the result reaches your device. History text stays on the laptop unless you turn on cloud sync."
        },
        {
          intro: "In",
          link: "https://www.typeless.com/help/quickstart/history-and-dictionary",
          label: "Typeless History",
          outro: " keeps each dictation on the laptop. You can download its original audio, or retry it with the same audio if it didn’t go through, which sends that audio to the cloud again. The Typeless help pages we read don’t say what happens if the connection drops mid-dictation. Test that with a harmless line before you rely on it."
        },
        "So for “buy a birthday candle”, write down four places per app: the audio on the laptop, the text in its History, any cloud copy, and the shared note. Recognition in the cloud is only one of them. Don’t fill in one app’s answer from the other.",
        {
          intro: "Sensay’s hosted recognition sends the recording to a speech service over the network. In",
          storyId: "A338",
          label: "Sensay for Mac 0.3.1",
          outro: ", a retry from History goes to the service selected when the retry is sent. If you recorded in Local mode and then switch to a hosted mode, a retry sends that recording to the hosted service. Reporting a mistake sends the saved recording and text to Sensay, even in Local mode."
        }
      ]
    },
    {
      label: "Change one thing",
      title: "Move the reminder",
      body: [
        "Keep the recognition mode fixed and put a harmless test line in a separate, unsynced document. You’ve removed the shared list from this example. You haven’t changed the speech service or its storage rules.",
        "If your concern is who reads the surprise, check sharing on the destination. If you also need the recording to stay on the computer, verify the recognition path and any later uploads. A setting labeled Local could still point to a server on another machine."
      ]
    }
  ],
  cta: [
    "Trace the",
    "birthday surprise.",
    "Find where you’d check for the audio, the app’s transcript and the final note. Which of those could change if you switched recognition modes?"
  ],
  related: [
    "A338",
    "A340"
  ]
};
