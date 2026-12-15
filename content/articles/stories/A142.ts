import type { StorySource } from "./types";

export const story142: StorySource = {
  id: "A142",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Recording modes",
  headline: [
    "Why dictation stops",
    "when you pause"
  ],
  summary: "Watch the recording indicator through a thinking pause. A hold shortcut ends a take on release, a toggle usually ends it on a second press and some tools stop automatically after silence. Check which rule applies to your app.",
  cover: {
    type: "mind-map",
    title: "What ended the take?",
    topic: "Stop event",
    branches: [
      {
        label: "Hold",
        detail: "Did you release the shortcut while thinking?"
      },
      {
        label: "Toggle",
        detail: "Did you press Start or Stop a second time?"
      },
      {
        label: "Silence",
        detail: "Does the tool document a timeout for quiet pauses?"
      }
    ]
  },
  lead: "“When the paint dries…” You look at the tin to find the waiting time. By the time you say “apply a second coat,” only half the advice is on the page.",
  chapters: [
    {
      label: "Your hands",
      title: "Make the pause visible",
      body: [
        "In an empty note, start a take and say “When the paint dries.” Pause for a few seconds with your hands still. Watch the app’s recording indicator. If it’s still listening, finish the instruction. End the take deliberately and check both halves.",
        {
          intro: "With",
          link: "https://www.sensay.app/facts",
          label: "Sensay’s hold shortcut",
          outro: ", keep the key down across a short pause. For a long look at the tin, release it and wait for the words. Start a new take for the second half. If you prefer hands free, check whether your chosen tool offers a toggle and whether it also has a timeout."
        }
      ]
    },
    {
      label: "The clock",
      title: "Try a documented limit",
      body: [
        {
          intro: "For built-in",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Mac Dictation",
          outro: ", Apple documents an automatic stop after 30 seconds without detected speech. In a quiet setting, try a short pause and then a separate take with a pause longer than that. If listening stops, restart before adding the second half."
        },
        "If the indicator stays on and the ending is missing, check the recording or transcript if available. A gap in the text alone doesn’t establish that a timer expired."
      ]
    }
  ],
  cta: [
    "Finish the",
    "instruction.",
    "Read both takes together. Keep “apply a second coat” once and add punctuation at the join."
  ],
  related: [
    "A363",
    "A168"
  ]
};
