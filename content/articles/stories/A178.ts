import type { StorySource } from "./types";

export const story178: StorySource = {
  id: "A178",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Project updates",
  headline: [
    "Dictate a project update",
    "that gives someone a next step"
  ],
  summary: "Say what changed, what still blocks the work and who should do what by when. Dictate those as separate sentences. Compare the result with your project board before posting it to the team.",
  cover: {
    type: "anatomy",
    title: "Three lines for a project channel",
    labels: [
      "Progress",
      "Blocker",
      "Next step"
    ],
    examples: [
      {
        label: "Print run",
        parts: [
          "We approved the cover proof.",
          "The printer still needs the spine width.",
          "Jo, send the spine width to the printer by noon London time today."
        ]
      },
      {
        label: "Room booking",
        parts: [
          "The hall is booked for 80 guests.",
          "We still need the seating plan.",
          "Tara, upload the seating plan by 3 pm Dublin time on Tuesday."
        ]
      }
    ]
  },
  lead: "“Quick update, we talked to the printer twice and I think we’re pretty much there.” The person measuring the book spine can read that sentence and go to lunch.",
  chapters: [
    {
      label: "What changed",
      title: "Start with the proof",
      body: [
        "Open the board and find one item that changed since the last update. A signed proof is something a teammate can verify. Dictate “We approved the cover proof” and stop there. A second call to the printer adds little unless it changed a decision.",
        {
          intro: "In an editable draft with",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, speak a sentence and release. Read the line before starting another take. Use a keyboard for names, links or exact measurements when that is faster."
        }
      ]
    },
    {
      label: "What is missing",
      title: "Separate a request from a promise",
      body: [
        "Say what the printer is waiting for. Then address the person who can unblock it. “Jo will send the width” sounds like a commitment. Use that wording only if Jo agreed. Otherwise ask Jo directly and leave room for a reply.",
        {
          label: "Update for the channel",
          template: "We approved the cover proof.\nThe printer still needs the spine width.\nJo, can you send the spine width to the printer by noon London time today?"
        }
      ]
    },
    {
      label: "Before posting",
      title: "Read only the last line",
      body: [
        "Compare Jo’s name and the cutoff with the board. If you drafted this yesterday, replace “today” with the correct date. Tag Jo manually and check the selected profile."
      ]
    }
  ],
  cta: [
    "Hide the",
    "first two lines.",
    "Can Jo still tell what to send, who needs it and when? Restore the context above the request before posting."
  ],
  related: [
    "A179",
    "A182"
  ]
};
