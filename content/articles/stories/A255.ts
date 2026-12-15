import type { StorySource } from "./types";

export const story255: StorySource = {
  id: "A255",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Long prompts",
  headline: [
    "Build a long AI prompt",
    "one recording at a time"
  ],
  summary: "Dictate each part into a separate line of an unsent draft. Wait for each line to appear, then combine the parts, remove conflicts and check the whole request in the chat box before sending.",
  cover: {
    type: "flowchart",
    title: "One prompt from several takes",
    steps: [
      {
        label: "Parts",
        detail: "Record the audience, route and output separately."
      },
      {
        label: "Assembly",
        detail: "Bring the checked lines into one draft."
      },
      {
        label: "Review",
        detail: "Resolve conflicting directions and read the complete prompt."
      },
      {
        label: "Delivery",
        detail: "Paste once into an empty chat input. Verify the last line before you send."
      }
    ]
  },
  lead: "Halfway through describing a walking tour you remember the city has closed the footbridge. It’s tempting to say “Actually, ignore the bridge” and keep talking. The bridge is still in the first half of the draft.",
  chapters: [
    {
      label: "Three takes",
      title: "Leave room between lines",
      body: [
        {
          intro: "Open a blank note. If you use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, speak a line and release. Keep the note active until the words arrive. Press Return yourself between takes. Other desktop dictation tools work here too."
        },
        "Start with “Plan an afternoon walk for first-time visitors.” On the next line, dictate “Start at the clock tower, cross the footbridge and end at the pottery.” Finish with “Give me four stops, with one sentence about each.”"
      ]
    },
    {
      label: "One revision",
      title: "Fix the route where it appears",
      body: [
        "Select the middle line and replace it by hand with “Start at the clock tower and end at the pottery. Stay on the east bank. The footbridge is closed.” This example assumes both destinations are on that bank.",
        "If the second take never arrived, pause assembly. Check the recording result before adding it again. Without that line, the answer can have four stops and still put everyone on the wrong side of the river."
      ]
    },
    {
      label: "One message",
      title: "Read it in the destination",
      body: [
        "Copy all three lines together. In a new, empty chat draft, paste once. Check that the first-time visitors, the closed bridge and four stops survived. Make any last correction there and send only when ready."
      ]
    }
  ],
  cta: [
    "Follow the",
    "route.",
    "Find both endpoints and the east bank rule in the final prompt. There should be no instruction to cross the bridge."
  ],
  related: [
    "A168",
    "A239"
  ]
};
