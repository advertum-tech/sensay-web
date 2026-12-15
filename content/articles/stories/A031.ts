import type { StorySource } from "./types";

export const story031: StorySource = {
  id: "A031",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Journaling",
  headline: [
    "Keeping a written journal",
    "with your voice"
  ],
  summary: "Open a dated note, dictate one thing that happened and add what you made of it. Save the text somewhere you can search tomorrow. If the entry is personal, check where your dictation tool sends audio and where the note syncs before speaking.",
  cover: {
    type: "anatomy",
    title: "Three things worth finding again",
    labels: [
      "Date",
      "Event",
      "Reflection"
    ],
    examples: [
      {
        label: "A small change",
        parts: [
          "15 December",
          "I walked home along the canal.",
          "I arrived late and felt unhurried."
        ]
      },
      {
        label: "Another day",
        parts: [
          "16 December",
          "I took the bus in the rain.",
          "I missed the quiet part of the walk."
        ]
      }
    ]
  },
  lead: "At the end of the month, a list of routes home might tell you when the weather changed. One extra sentence can tell you why you kept taking the long way.",
  chapters: [
    {
      label: "The first minute",
      title: "Start with something ordinary",
      body: [
        "Create a note called “2026-12-15 Walk home”. Use a folder you can find without opening the dictation app. Put the date in the body as well if you often copy entries into a longer document.",
        {
          intro: "Click below the date. On a Mac, start the shortcut shown under",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Keyboard → Dictation",
          outro: ". Say “I walked home along the canal.” Stop with Escape. On Windows 11 you can use Win + H online and click the microphone again to stop."
        },
        "Read the sentence once. If it says “canal”, leave it alone. Add the part only you could write, perhaps “I arrived late and felt unhurried.” Keep the contradiction if it’s true."
      ]
    },
    {
      label: "Tomorrow",
      title: "Leave a trail you can follow",
      body: [
        "Save, close and search for “canal”. If your editor searches only titles, rename the entry to include that word. If an older canal walk lives in a paper diary, add a dated line from that page so the same search finds both walks. Tomorrow add a separate note with its own date. Try “I took the bus in the rain. I missed the quiet part of the walk.”",
        {
          label: "One entry",
          template: "Date and a word to look up: \nWhat happened: \nWhat stayed with me:"
        }
      ]
    },
    {
      label: "Private entries",
      title: "Choose what to keep",
      body: [
        {
          intro: "For a private journal, check the destination folder’s cloud settings and the microphone app’s history separately.",
          link: "https://www.sensay.app/facts",
          label: "Sensay’s hosted recognition",
          outro: " sends recorded audio over the network. A text file on your computer alone doesn’t make that audio path local."
        },
        "If a sentence feels too personal to say or send to a service, type that part. The journal only needs the words you decide to keep."
      ]
    }
  ],
  cta: [
    "Look up",
    "one walk.",
    "Close the editor and find the entry from its place name. Can you tell why you took that route?"
  ],
  related: [
    "A030",
    "A412"
  ]
};
