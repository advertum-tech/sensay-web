import type { StorySource } from "./types";

export const story286: StorySource = {
  id: "A286",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Video access",
  headline: [
    "Captions, subtitles",
    "or a transcript?"
  ],
  summary: "Choose captions for viewers who need dialogue and meaningful sounds in time with a video. Use translated subtitles for viewers following another language. Offer a transcript for people who want to read or search the scene at their own pace.",
  cover: {
    type: "comparison",
    title: "An unseen bell interrupts the scene",
    criterion: "Check",
    options: [
      {
        label: "Timed lines"
      },
      {
        label: "Transcript"
      }
    ],
    rows: [
      {
        label: "English captions",
        values: [
          "[doorbell rings] then “Already?” as each sound happens.",
          "[Doorbell rings.] Sol asks, “Already?”"
        ]
      },
      {
        label: "Spanish subtitles",
        values: [
          "“¿Ya?” at the reply. Include the bell if viewers need it in text.",
          "In a Spanish text edition, include the bell and identify Sol."
        ]
      },
      {
        label: "Reader control",
        values: [
          "Play, pause or rewind to follow the scene.",
          "Search for Sol or the bell without playing the clip."
        ]
      }
    ]
  },
  lead: "Sol looks up from an empty table and says “Already?” The camera never shows the front door. Muting the clip makes a perfectly accurate line of dialogue almost useless.",
  chapters: [
    {
      label: "In time with the picture",
      title: "What a viewer needs to hear",
      body: [
        "At four seconds a bell rings. At six Sol speaks. Put the bell cue at four and the reply at six. Don’t put the two together at the start. That would give away the reaction before it happens.",
        {
          intro: "",
          link: "https://www.w3.org/WAI/media/av/captions/",
          label: "W3C’s caption guidance",
          outro: " includes sounds that carry meaning. A fan in the kitchen might add nothing here. The bell explains the entire joke."
        }
      ]
    },
    {
      label: "In another language",
      title: "Who is relying on the sound?",
      body: [
        "For a Spanish-speaking viewer who can hear the bell, “¿Ya?” may be enough. For someone watching silently, include “[suena el timbre]” too. A platform might call either track subtitles. Check the actual cues before you promise that someone can watch with the sound off."
      ]
    },
    {
      label: "On a page",
      title: "What disappears with the picture?",
      body: [
        {
          intro: "For a",
          link: "https://www.w3.org/WAI/media/av/transcripts/",
          label: "descriptive transcript",
          outro: ", add the visible action that the soundtrack leaves out. One possible text version is “Sol sits at an empty table. The doorbell rings. Sol looks up and asks, ‘Already?’” A searchable page can also link back to the moment in the film."
        },
        "For this scene, publish a timed track for playback and the readable paragraph alongside it if visitors need both. The labels on the export menu won’t tell you whether the bell survived."
      ]
    }
  ],
  cta: [
    "Mute the",
    "first six seconds.",
    "Watch someone read the captions. Can they tell what made Sol look up before the answer appears?"
  ],
  related: [
    "A284",
    "A264"
  ]
};
