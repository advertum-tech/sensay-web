import type { StorySource } from "./types";

export const story307: StorySource = {
  id: "A307",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Google Slides",
  headline: [
    "Voice type speaker notes",
    "and move a line onto a slide"
  ],
  summary: "In Google Slides on desktop Chrome, choose Tools → Dictate speaker notes. The words go into your notes. Stop the microphone and copy only the line you want the audience to see into a slide text box.",
  cover: {
    type: "comparison",
    title: "One public line, one cue",
    criterion: "Check",
    options: [
      {
        label: "Speaker notes"
      },
      {
        label: "Slide text box"
      }
    ],
    rows: [
      {
        label: "Entry",
        values: [
          "Tools → Dictate speaker notes.",
          "Paste the selected line into the box."
        ]
      },
      {
        label: "Example",
        values: [
          "Doors open at seven. Wait for Sam’s signal.",
          "Doors open at seven."
        ]
      },
      {
        label: "Audience",
        values: [
          "Keep the notes pane off the shared screen.",
          "Check the slide in Slideshow mode."
        ]
      }
    ]
  },
  lead: "Sam is running the lights. The audience needs the start time. Only you need the reminder to wait for Sam.",
  chapters: [
    {
      label: "At your desk",
      title: "Keep the full cue below the slide",
      body: [
        {
          intro: "Open an editable presentation in an up-to-date Chrome window. Select the slide. Under",
          link: "https://support.google.com/accessibility/answer/4492226?hl=en",
          label: "Tools → Dictate speaker notes",
          outro: ", choose your language and click the microphone. Allow access for the site if prompted."
        },
        "Say “Doors open at seven.” Then say “Wait for Sam’s signal.” Click the microphone to stop. Look in the speaker notes. If both sentences run together, split them by hand before copying."
      ]
    },
    {
      label: "On the slide",
      title: "Transfer only what belongs on screen",
      body: [
        "Select the first sentence through “seven” and its period. Copy it. Click inside a placeholder or choose Insert → Text box and draw a box on the slide. Paste with the caret visible. Undo if the second sentence came along.",
        {
          intro: "To test direct entry separately, put the caret in another empty slide text box and try",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows 11 voice typing",
          outro: " with Win + H online. Stop and inspect the box. If the words landed in the notes, remove the duplicate and use the copy route."
        }
      ]
    },
    {
      label: "In the room",
      title: "Inspect the audience window",
      body: [
        "Start Slideshow and look at the actual window you plan to share. Check for the opening time and the absence of Sam’s cue. Captions during a talk display live speech. They don’t create the saved text box.",
        "Someone with access to the deck may be able to read the notes. Leave confidential information outside the file."
      ]
    }
  ],
  cta: [
    "Search the",
    "visible slide.",
    "Can the audience find the time without learning who runs the lights?"
  ],
  related: [
    "A308",
    "A310"
  ]
};
