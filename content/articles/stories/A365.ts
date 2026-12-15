import type { StorySource } from "./types";

export const story365: StorySource = {
  id: "A365",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-15T16:22:09Z",
  topic: "Choosing a tool",
  headline: [
    "Dictation apps or audio",
    "transcription services?"
  ],
  summary: "Use Dictate for a new sentence at the cursor. For an existing recording, use a service that accepts the file. In Word for the web, Transcribe can turn an uploaded recording into sections you review before adding them to the document.",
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
      label: "Word for the web",
      title: "Word Dictate vs. Transcribe on the same field trip",
      body: [
        {
          intro: "In an editable document, try",
          storyId: "A022",
          label: "Word Dictate",
          outro: " for the new thought. Click below “Next trip,” choose Home → Dictate, say “Take the spare batteries next time” and stop the microphone. The line should already be in the list."
        },
        {
          intro: "For the hour of field audio, open Word for the web in Edge or Chrome. Sign in with an eligible Microsoft 365 account and check",
          link: "https://support.microsoft.com/en-us/word/transcribe-your-recordings",
          label: "Microsoft’s Transcribe requirements",
          outro: ". Check your remaining upload allowance first. Word stores the recording in OneDrive, so only use audio you can store there."
        },
        "Open Home → the menu beside Dictate → Transcribe. Choose Upload audio, select the M4A file and keep the pane open. Play the timestamp beside the dawn observation. Correct the bird’s name if needed, put the cursor under “Sightings” and use Add section to document.",
        "The two headings now answer different questions. “Sightings” contains a checked excerpt from the trip. “Next trip” holds a new reminder. If the upload option is unavailable, choose an approved file transcription service. Sensay can help write the new line."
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
