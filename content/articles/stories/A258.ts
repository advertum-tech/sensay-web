import type { StorySource } from "./types";

export const story258: StorySource = {
  id: "A258",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Meeting access",
  headline: [
    "Live meeting transcription",
    "or a transcript afterward?"
  ],
  summary: "Choose live text when someone needs to respond during the meeting. Transcribe a recording afterward when a reviewer needs to replay and correct a passage. If you need both, confirm that you can keep a record before the call starts.",
  cover: {
    type: "comparison",
    title: "Two deadlines for the same workshop",
    criterion: "Check",
    options: [
      {
        label: "During the call"
      },
      {
        label: "From a recording"
      }
    ],
    rows: [
      {
        label: "Reader",
        values: [
          "A participant about to ask a question",
          "An editor preparing the minutes"
        ]
      },
      {
        label: "Result",
        values: [
          "Words as the discussion unfolds",
          "A draft the editor can replay and correct"
        ]
      },
      {
        label: "Risk",
        values: [
          "The display may disappear after the call.",
          "The recording may omit a voice or start late."
        ]
      }
    ]
  },
  lead: "A workshop host asks everyone to take out the green sheet. Two people reach for the blue one. A perfect transcript on Friday won’t help them join Wednesday’s exercise.",
  chapters: [
    {
      label: "At the table",
      title: "Check what people can see",
      body: [
        "Before the workshop, have the host say “green sheet” while a participant checks the live display. Confirm the spoken language and test the person joining remotely too. If the word appears as “clean”, pause and clarify the color in chat.",
        {
          intro: "Live captions and a saved transcript are separate controls in some tools. For example,",
          link: "https://support.microsoft.com/en-us/teams/meetings/use-live-captions-in-microsoft-teams-meetings",
          label: "Microsoft Teams",
          outro: " doesn’t retain the live captions. If you need saved text, check whether you can start transcription and who can retrieve it."
        }
      ]
    },
    {
      label: "After the call",
      title: "Check what the editor can recover",
      body: [
        "Agree on recording and access with the participants first. If you plan to use a recording, play a short test from both sides. A saved transcript alone may tell you what the software heard. It won’t supply missing audio.",
        "Suppose the group later switches to blue for the final exercise. In the minutes, preserve the change and the point where it took effect. Replacing every occurrence of “green” would erase the first instruction."
      ]
    }
  ],
  cta: [
    "Ask the",
    "host twice.",
    "Who will check the live color instruction, and who will be able to replay the change afterward? Give each job a name before the workshop."
  ],
  related: [
    "A266",
    "A271"
  ]
};
