import type { StorySource } from "./types";

export const story343: StorySource = {
  id: "A343",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Support privacy",
  headline: [
    "What goes into",
    "a speech recognition error report?"
  ],
  summary: "In Sensay for Mac 0.3.1, clicking “Report a mistake in the text” on an eligible History entry sends its saved audio, transcript and request metadata to the Sensay API, even with Local selected for recognition. There’s no preview step. Leave it unclicked if any part is unsuitable to share.",
  cover: {
    type: "anatomy",
    title: "What a Mac error report can carry",
    labels: [
      "Recorded audio",
      "History text",
      "Request metadata"
    ],
    examples: [
      {
        label: "Quiet example",
        parts: [
          "Your voice saying “Blue kite”",
          "“Blue light”",
          "App version, macOS version, processor type and App ID if available"
        ]
      },
      {
        label: "A voice nearby",
        parts: [
          "“Blue kite” plus a name in the background",
          "“Blue light”",
          "The same client details and App ID if available"
        ]
      }
    ]
  },
  lead: "You’ve corrected “light” to “kite” in a document. The sentence looks harmless. What about the person who called a name across the room while you were speaking?",
  chapters: [
    {
      label: "The entry",
      title: "Consider the whole clip",
      body: [
        "In the Mac menu bar, open Sensay → History and find the attempt. Hover over the row to read the controls. Stop before clicking the report button. The action is optional and starts sending without asking you to select attachments.",
        "The report uses the stored recording as it is and the text associated with that row. Editing the document leaves both untouched. The background voice could be audible even if the recognizer omitted every one of its words. This version offers no playback control on the row."
      ]
    },
    {
      label: "The destination",
      title: "Check the separate report route",
      body: [
        "The Mac client includes a User-Agent identifying the app version, macOS version and processor architecture. It also includes an App ID derived from a device identifier when available. Don’t assume a report is anonymous because you see no email field.",
        {
          intro: "The",
          link: "https://www.sensay.app/facts",
          label: "Local speech service setting",
          outro: " lets you point recognition at your own server. A report goes to the configured Sensay API separately. Decide whether that destination is allowed for the recording, text and associated details together."
        }
      ]
    },
    {
      label: "Your choice",
      title: "Keep the original out",
      body: [
        "If you can’t establish what else the clip contains, leave the original unreported. Prepare a harmless example in a quiet room or write a description for support through an approved channel. An email draft or web form may introduce other attachments. Check those on their own."
      ]
    }
  ],
  cta: [
    "Audit the",
    "kite example.",
    "Assume the background name belongs to a client. Decide whether the original clip may leave your computer before touching the report button."
  ],
  related: [
    "A350",
    "A356"
  ]
};
