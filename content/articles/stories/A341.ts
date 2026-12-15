import type { StorySource } from "./types";

export const story341: StorySource = {
  id: "A341",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Audio privacy",
  headline: [
    "What “no audio stored”",
    "can tell you about dictation"
  ],
  summary: "Read the claim for the named feature, location and period. A service can process audio without keeping a recording. Check device files, provider retention, diagnostic logs and support reports separately, then ask what happens to the text.",
  cover: {
    type: "mind-map",
    title: "Four places to check",
    topic: "No audio stored",
    branches: [
      {
        label: "Device",
        detail: "Can a completed or failed take leave a playable file?"
      },
      {
        label: "Service",
        detail: "Does audio leave the computer? When does the provider discard it?"
      },
      {
        label: "Logs",
        detail: "Are there only timings, or can logs contain words or recordings?"
      },
      {
        label: "Reports",
        detail: "What attachments go with feedback, and how long can support keep them?"
      }
    ]
  },
  lead: "Imagine a failed dictation followed by a support button labeled “Report.” The product page said no audio was stored. Would you be comfortable clicking that button while the sentence is still on your mind?",
  chapters: [
    {
      label: "Routine use",
      title: "Read the subject of the sentence",
      body: [
        {
          intro: "The privacy section for",
          link: "https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web",
          label: "Dictate in Word for the web",
          outro: " says the service doesn’t store audio or transcribed text. Speech still goes to Microsoft for processing. If you save the document, the words remain available wherever you saved it."
        },
        "Now look for a separate statement about your device. Does your app save failed recordings for retry? Does an audio file expire while a line of text stays in history? A text row by itself answers neither question."
      ]
    },
    {
      label: "Diagnostics",
      title: "Read the report form before acting",
      body: [
        {
          intro: "A second product illustrates why the button deserves attention. According to",
          link: "https://docs.wisprflow.ai/articles/7837779518",
          label: "Wispr Flow’s reporting guide",
          outro: ", a reported dictation can include retained audio, transcript versions and logs. Wispr says it keeps reported dictations as feedback and can use them for training and evaluation regardless of the model improvement setting. These are Flow’s terms for reports, separate from the Word example."
        },
        "Even the word “logs” needs a follow-up. Ask whether they contain duration and error codes alone, or also excerpts and attachments. A report that includes both audio and logs tells you little about what the log file itself contains."
      ]
    },
    {
      label: "Your decision",
      title: "Write down the missing answer",
      body: [
        "For the failed take, check whether you can describe the error without submitting the entry. If the attachments or retention terms remain unclear, leave the report unsent. Send a general question through an authorized support channel if needed.",
        {
          label: "Question for support",
          template: "For a failed desktop dictation, what audio or text remains on my device and your servers? What goes into diagnostics automatically? If I report that entry, which files do you receive and when are they deleted?"
        }
      ]
    }
  ],
  cta: [
    "Locate one",
    "exception.",
    "Look for the word “feedback” in your app’s policy and check whether reporting changes the retention rule."
  ],
  related: [
    "A340",
    "A348"
  ]
};
