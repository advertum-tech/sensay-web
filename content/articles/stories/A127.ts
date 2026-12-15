import type { StorySource } from "./types";

export const story127: StorySource = {
  id: "A127",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Room acoustics",
  headline: [
    "Can a room echo",
    "change your dictation?"
  ],
  summary: "Reflected speech can make words harder to distinguish. Compare the same sentence near a bare wall and farther into the room, keeping the mic in the same position relative to your mouth. Listen to both recordings and check the words separately.",
  cover: {
    type: "comparison",
    title: "Two positions for the same chair and microphone",
    criterion: "Check",
    options: [
      {
        label: "Near a bare wall"
      },
      {
        label: "Farther into the room"
      }
    ],
    rows: [
      {
        label: "Hold steady",
        values: [
          "Normal voice and usual mic distance",
          "Same voice, distance and direction"
        ]
      },
      {
        label: "Listen",
        values: [
          "Does the last sound linger through the pause?",
          "Does it fade sooner here?"
        ]
      },
      {
        label: "Read",
        values: [
          "Check “six” and “seats” in the transcript",
          "Check those same words before choosing"
        ]
      }
    ]
  },
  lead: "A room can be so quiet that you can hear your own chair creak. Then you say “six seats” and the first word seems to hang around for the second.",
  chapters: [
    {
      label: "The sound",
      title: "What comes back from the wall",
      body: [
        {
          intro: "Your microphone hears your voice directly and also hears copies that bounce off nearby surfaces. You may hear a short wash of sound after a word, even without a distinct repeating echo.",
          link: "https://www.shure.com/damfiles/default/global/documents/publications/en/performance-production/microphone_techniques_for_live_sound_reinforcement_english.pdf-3df433145fca686a736beeb5da588efa.pdf#page=15",
          label: "Shure’s microphone placement guide",
          outro: " explains why the balance between direct and reflected speech matters."
        },
        "Before buying anything, look at what you can move. A laptop and chair can move together while keeping the mic at the same distance. Moving just the laptop also changes how much direct speech reaches it."
      ]
    },
    {
      label: "The move",
      title: "Leave a gap after “seats”",
      body: [
        "Near the wall, record “Reserve six seats” in a local recorder. Pause, then add “in the front row.” Repeat in your dictation tool using the same mic. Label the recording and draft “Wall.”",
        "Move the chair and laptop farther into the room. Keep their orientation, your posture, the mic settings and the background noise as similar as possible. Make both takes again and label them “Room.” Listen at the same playback volume. How much voice trails into that pause?"
      ]
    },
    {
      label: "The evidence",
      title: "A nicer sound and a better sentence",
      body: [
        "Suppose the second recording sounds drier but both drafts say “Reserve six seats in the front row.” You have a listening preference and no difference in those words. If only one draft keeps “six,” repeat in reverse order before settling on a spot. These are separate performances.",
        "If neither position helps, try moving the mic a little closer as its own experiment. Leave the chair where it is for that one."
      ]
    }
  ],
  cta: [
    "Reverse the",
    "seating order.",
    "Start in the middle of the room this time. Check whether the same position still gives you all six seats."
  ],
  related: [
    "A128",
    "A122"
  ]
};
