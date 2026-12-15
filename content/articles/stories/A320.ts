import type { StorySource } from "./types";

export const story320: StorySource = {
  id: "A320",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "One-handed input",
  headline: [
    "Dictate and edit a sentence",
    "with one hand"
  ],
  summary: "Choose a recording control you can reach with one hand. Test the hold for a whole phrase, release it and use the same hand to make a correction. If the hold gets in the way, try a start and stop method that lets you let go.",
  cover: {
    type: "flowchart",
    title: "One hand at the keyboard",
    steps: [
      {
        label: "Reach",
        detail: "Locate an available recording key from your usual hand position."
      },
      {
        label: "Hold and release",
        detail: "Say “Pack the tent” while holding the key. Release and check that recording ends."
      },
      {
        label: "Edit",
        detail: "At the end of “tent” add an s with the same hand. Check for “tents.”"
      }
    ]
  },
  lead: "You can reach the recording key with your thumb. Can you let go, move to the end of the line and type a letter without needing someone to hold another key?",
  chapters: [
    {
      label: "The hold",
      title: "Leave the pointer where it is",
      body: [
        "Start in a blank editable note. Set the insertion point with the hand you’ll use for the whole test. Find the shortcut your app actually accepts. If even a brief hold feels awkward, skip to the alternative below.",
        {
          intro: "With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, say “Pack the tent” and release. Leave your hand free while the words arrive. If you have to move the pointer to stop recording, include that movement in your assessment."
        }
      ]
    },
    {
      label: "The handoff",
      title: "Go from recording to editing",
      body: [
        "Make sure the draft says “Pack the tent.” Move the caret just after the final t, before any punctuation. Type s with the same hand. You should have “Pack the tents.” Check that the key typed a letter and didn’t activate another command.",
        {
          intro: "Try your usual sentence length next. A short hold may work for a packing list and be impractical for a paragraph. If so, try a toggle your tool supports. Tap to start, speak, tap to stop and repeat the edit. If neither gesture works, explore a",
          storyId: "A319",
          label: "workflow without a held key"
        }
      ]
    }
  ],
  cta: [
    "Add one",
    "more item.",
    "Dictate “Bring the cup” and make it plural with the same hand. Include moving the caret if the app supplied a period."
  ],
  related: [
    "A327",
    "A330"
  ]
};
