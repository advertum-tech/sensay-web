import type { StorySource } from "./types";

export const story180: StorySource = {
  id: "A180",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Sales emails",
  headline: [
    "Dictate a sales follow-up",
    "with one agreed next step"
  ],
  summary: "Check your demo notes for one promise with an owner and date. Dictate a short message confirming that action. Add the recipient by hand after you have verified the address and the date against the original conversation.",
  cover: {
    type: "anatomy",
    title: "One commitment from the demo",
    labels: [
      "Agreement",
      "Evidence",
      "Next contact"
    ],
    examples: [
      {
        label: "Import test",
        parts: [
          "We agreed I’d email a sample CSV on 14 May.",
          "You confirmed the three-column file for that date.",
          "I’ll send that CSV on 14 May."
        ]
      },
      {
        label: "Team review",
        parts: [
          "We agreed I’d email a role table on 20 May.",
          "You confirmed the table should include reviewers.",
          "I’ll send the role table on 20 May."
        ]
      }
    ]
  },
  lead: "Your notebook says “pricing?”, “pilot in June?” and “send sample CSV, 14 May”. After a good demo it is easy to turn three lines of notes into three promises. Only one line survived the customer’s calendar check.",
  chapters: [
    {
      label: "The notes",
      title: "Read the verbs back",
      body: [
        "Replay the decision in your own words. Did the buyer ask for a quote or ask how quotes work? Did anyone choose a pilot date? In this example the buyer picked the three-column file and you agreed to send it on 14 May. Leave the other topics in your notes."
      ]
    },
    {
      label: "The draft",
      title: "Keep the address empty",
      body: [
        {
          intro: "Open an unsent message. You can use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " to dictate the body as a short take. Say the agreement first, then the action you own. Enter “CSV” and the date by hand if the transcript changes either. Keep the subject focused on that same file."
        },
        {
          label: "Body for the agreed example",
          template: "Hi Ana,\n\nThanks for walking through the import with me. We agreed to check the format using the three-column example you chose. I’ll email you that CSV on 14 May."
        }
      ]
    },
    {
      label: "The recipient",
      title: "Check who was in the room",
      body: [
        "The address book offers Ana from procurement and Anna from the implementation team. Open the meeting invitation and match the full address of the person who requested the file. Check the recipients again after selecting the suggestion. Remove any inherited CC that does not belong."
      ]
    }
  ],
  cta: [
    "Count the",
    "promises.",
    "Highlight the one action and date. A line about starting a pilot in June would need a separate agreement."
  ],
  related: [
    "A178",
    "A183"
  ]
};
