import type { StorySource } from "./types";

export const story138: StorySource = {
  id: "A138",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Empty results",
  headline: [
    "Dictation records audio",
    "but returns no text"
  ],
  summary: "First look for a completed transcript in the dictation app. If there’s none, listen to the saved clip if available or make a separate test recording. If only a separate test sounds clear, check the dictation app’s selected mic and access too. Once you know it captured speech, check language and request status.",
  cover: {
    type: "decision-tree",
    title: "Listen before changing settings",
    question: "Can you hear the words in the saved clip or a separate microphone test?",
    yes: {
      label: "Yes, clear speech",
      detail: "Separate test? Check the dictation app’s mic and permissions too. With clear input, check language and status."
    },
    no: {
      label: "No audible words",
      detail: "Check playback first, then the selected input, mute switch and microphone access."
    }
  },
  lead: "The counter reaches six seconds. You stop recording. The cursor blinks on an empty line. Six seconds tells you how long you waited, but it can’t tell you what the microphone picked up.",
  chapters: [
    {
      label: "Protect the draft",
      title: "Check for words elsewhere",
      body: [
        "Leave the original draft intact. Let the attempt finish. If your app shows a list of results, open the matching entry. A complete sentence there means recognition produced text. Check the original field for a delayed insertion before copying anything.",
        "For a pending request, note its status. A failed connection and a completed request with an empty result are different observations. Keep the error wording if one appears."
      ]
    },
    {
      label: "A listening test",
      title: "Can you hear the kettle?",
      body: [
        {
          intro: "Play the original clip if your tool makes it available. If you have no playback option, try a separate test. On Windows 11, open",
          link: "https://support.microsoft.com/en-us/windows/apps/sound-recorder-app-for-windows-faq",
          label: "Sound Recorder",
          outro: ", use the same microphone if available and select Start recording. Say “The kettle is on the shelf,” then select Stop recording and play the new clip."
        },
        "If it sounds silent, play a known recording to check your speakers. Once playback works, check the selected input, physical mute and app permissions. A clear second recording still leaves the first app’s microphone access in question."
      ]
    },
    {
      label: "Next attempt",
      title: "Change one condition",
      body: [
        {
          figure: {
            type: "mind-map",
            title: "What an empty result can mean",
            topic: "No words",
            branches: [
              {
                label: "Silence",
                detail: "Verify playback, then check the recording input."
              },
              {
                label: "Language",
                detail: "Match the recognition language to your test sentence if possible."
              },
              {
                label: "Service",
                detail: "Distinguish a pending or failed request from a completed empty result."
              }
            ]
          }
        },
        "Suppose the kettle is clear but the recognizer expects French. If available, select English for recognition, then repeat the same sentence once in a new blank note. A mismatch can also produce wrong words. An empty field alone doesn’t identify the language as the cause.",
        "If the request finishes empty again, save the time, language, app version and status for support. Leave private audio out of the report."
      ]
    }
  ],
  cta: [
    "Name the",
    "last success.",
    "Did you hear the sentence, see a completed transcript or only see the timer move? Start the next check at the first missing result."
  ],
  related: [
    "A043",
    "A139"
  ]
};
