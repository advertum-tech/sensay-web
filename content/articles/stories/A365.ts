import type { StorySource } from "./types";

export const story365: StorySource = {
  id: "A365",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Choosing a tool",
  headline: [
    "Dictation apps or audio",
    "transcription services?"
  ],
  summary: "For words you’re about to say, look for microphone input and insertion into the app where you write. For a recording you already have, check file import and export. A single product can offer both, so check each feature separately.",
  cover: {
    type: "comparison",
    title: "Two jobs after a field trip",
    criterion: "Check",
    options: [
      {
        label: "Dictation"
      },
      {
        label: "File transcription"
      }
    ],
    rows: [
      {
        label: "Starting point",
        values: [
          "A new thought you speak",
          "A saved recording"
        ]
      },
      {
        label: "What to check",
        values: [
          "Can it type into your notes?",
          "Can it read your file type and length?"
        ]
      },
      {
        label: "Useful output",
        values: [
          "An editable line at the cursor",
          "A transcript you can save and check"
        ]
      }
    ]
  },
  lead: "A birdwatcher comes home with an hour of spoken observations and one more thought. “Take the spare batteries next time.” Both jobs involve speech. Only one needs a microphone now.",
  chapters: [
    {
      label: "The recording",
      title: "Start with the file",
      body: [
        "Find its extension and duration. If it’s a sixty-minute M4A, a service with a thirty-minute limit won’t take the whole recording in one go. Check the actual plan you’d use and where it processes the audio before sharing any field notes.",
        "Test a short, harmless file in the same format. Export the text and try finding one observation in the audio. If you need to revisit a call at dawn, timestamps may be worth more than a beautifully formatted paragraph. A short test still leaves the full length to verify."
      ]
    },
    {
      label: "The reminder",
      title: "Put it on the packing list",
      body: [
        {
          intro: "Click in a new line in your list. With a desktop dictation app such as",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, speak the battery reminder and release. Check where the words land. That tests live microphone input only."
        },
        "What if you already spoke the reminder at the end of the recording? Copy that line from the checked transcript. There’s no need to say it twice."
      ]
    }
  ],
  cta: [
    "Check the",
    "starting point.",
    "Already recorded it? Look for file import. For a new reminder you want to speak into your list, try Sensay."
  ],
  related: [
    "A262",
    "A164"
  ]
};
