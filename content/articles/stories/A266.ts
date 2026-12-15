import type { StorySource } from "./types";

export const story266: StorySource = {
  id: "A266",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Meeting audio",
  headline: [
    "Prepare meeting audio",
    "one voice at a time"
  ],
  summary: "Record a short test through the same setup you’ll use for the meeting. Let each person speak alone, then have them trade a sentence. Replay the saved recording at one volume and adjust the quieter or distorted source before continuing.",
  cover: {
    type: "mind-map",
    title: "What to put in the sound check",
    topic: "Two people, one test recording",
    branches: [
      {
        label: "Host",
        detail: "Read a short phrase in your usual seat."
      },
      {
        label: "Guest",
        detail: "Answer at the distance you’ll actually use."
      },
      {
        label: "Channels",
        detail: "Find which track contains each voice."
      },
      {
        label: "Level",
        detail: "Play both at one volume. Check soft words and loud peaks."
      }
    ]
  },
  lead: "The guest sounds fine in your headphones. When you replay the meeting, you have to turn the volume all the way up for the guest and back down for yourself. You’ve just discovered why a sound check needs a playback step.",
  chapters: [
    {
      label: "The test",
      title: "Choose words that can disappear",
      body: [
        "With everyone’s agreement, use your intended recording method for a brief rehearsal. Have the host say “Pack six small boxes” and the guest answer “Five boxes, please.” Include a natural laugh or louder phrase. Stop and open the saved file.",
        "Can you hear the difference between five and six without touching the volume control? If the guest is buried, check their selected microphone and distance first. Repeat the test after one change. Turning up the whole mix also turns up the host."
      ]
    },
    {
      label: "The tracks",
      title: "Look at the part you can fix",
      body: [
        {
          intro: "If you control the input, check for overload on the loud phrase. In",
          link: "https://manual.audacityteam.org/man/meter_toolbar.html",
          label: "Audacity’s recording meter",
          outro: ", a clipping indicator is a reason to lower the input and make another test. A quieter playback setting can hide the loudness without repairing a distorted take."
        },
        {
          intro: "If you have separate files, open both.",
          link: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064394",
          label: "Zoom computer recordings",
          outro: " can include separate participant audio when configured for it. Make sure a guest file really contains the guest. Keep the originals before making a combined copy."
        }
      ]
    }
  ],
  cta: [
    "Listen for",
    "the correction.",
    "Play the exchange once from the saved test. Could somebody write “five boxes” without needing you to repeat it?"
  ],
  related: [
    "A258",
    "A291"
  ]
};
