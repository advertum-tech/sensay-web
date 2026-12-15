import type { StorySource } from "./types";

export const story416: StorySource = {
  id: "A416",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Desk reference",
  headline: [
    "Make a dictation cheat sheet",
    "you can trust next month"
  ],
  summary: "Write down the shortcut you actually use, the microphone and speech service selected in your app, a known working text field and a recovery step you have tested. Date the sheet. Leave passwords, private server addresses and real dictations off it.",
  cover: {
    type: "mind-map",
    title: "A card beside your keyboard",
    topic: "My setup",
    branches: [
      {
        label: "Gesture",
        detail: "Which key starts a take and what ends it?"
      },
      {
        label: "Input",
        detail: "Which microphone did the app actually use?"
      },
      {
        label: "Recognition",
        detail: "Which service or model was selected, if shown?"
      },
      {
        label: "Recovery",
        detail: "Where can you find a missing sentence? When did you check?"
      }
    ]
  },
  lead: "A sticky note that says “Press the key” makes perfect sense on Friday afternoon. After two weeks away, you may be looking at a different keyboard.",
  chapters: [
    {
      label: "Fill it in",
      title: "Follow a successful take",
      body: [
        "In a blank document, dictate “The red folder is on the lower shelf.” Stop and check the whole sentence. Record the gesture, the device name from the app and the destination that worked. If the software hides the model, write “unknown.” A familiar brand name won’t tell you the model version.",
        {
          label: "My dictation setup",
          template: "Checked on [date] in [app and version]\nStart and finish [gesture]\nMicrophone [name]\nService or model [selection or unknown]\nWorking field [app and field]\nIf text is missing [tested action or unverified]"
        }
      ]
    },
    {
      label: "A rehearsal",
      title: "Prove the last line",
      body: [
        {
          intro: "If you use",
          link: "https://www.sensay.app/facts",
          label: "Sensay on Mac or Linux",
          outro: ", find the test sentence in History after the take finishes. Copy it into another empty document. Verify “lower shelf.” If that works, your recovery line can say “Check History, copy the matching text, check for duplicates before pasting.”"
        },
        "If you have no history, mark recovery unverified. Draft important text in a document you can save. After changing headsets, repeat the test and update the device name and date.",
        "After your first week, revisit “Working field.” If dictation saved you effort in email but slowed you down in notes, retest the card in a blank email and record that field instead."
      ]
    }
  ],
  cta: [
    "Hand the card",
    "to future you.",
    "Put the settings window away. Can you enter the red-folder sentence and find your fallback using just the card?"
  ],
  related: [
    "A370",
    "A398"
  ]
};
