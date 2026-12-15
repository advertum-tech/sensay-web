import type { StorySource } from "./types";

export const story261: StorySource = {
  id: "A261",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Meeting follow-up",
  headline: [
    "Find the action item",
    "in the transcript"
  ],
  summary: "Find the turn where someone commits to an action. Record the task, the owner and the deadline with a timestamp. Check later turns for changes and mark any missing detail as open.",
  cover: {
    type: "anatomy",
    title: "A correction in the same meeting",
    labels: [
      "Action and evidence",
      "Owner",
      "Due date"
    ],
    examples: [
      {
        label: "First promise",
        parts: [
          "07:14 Jo says “I’ll send the seating plan by Thursday.”",
          "Jo",
          "Thursday, subject to later changes"
        ]
      },
      {
        label: "Later agreement",
        parts: [
          "08:03 Mo says “I’ll send it instead.” At 08:09 Jo says “Yes, please do, still by Thursday.”",
          "Mo, for the seating plan",
          "Thursday, confirmed at 08:09"
        ]
      }
    ]
  },
  lead: "A search for “I’ll” gives you two people promising to email the same seating plan. Sending a reminder to both would create a second job that nobody agreed to do.",
  chapters: [
    {
      label: "The handoff",
      title: "Follow the object through the conversation",
      body: [
        "Search for “seating plan” first. Read the next few turns, including the ones that only call it “it”. Open the recording at 08:03 if there’s any doubt about the name on the speaker label.",
        "The earlier promise explains the task. The later exchange settles who owns it now. Keep both references so the first volunteer can see why their name disappeared.",
        {
          label: "Action line for the meeting notes",
          template: "Send the seating plan — Mo — Thursday.\nTask at 07:14. Mo takes over at 08:03. Jo confirms the handoff and deadline at 08:09.\nBefore scheduling a reminder, confirm the calendar date if “Thursday” is ambiguous."
        }
      ]
    },
    {
      label: "The gap",
      title: "Leave a blank where the meeting did",
      body: [
        "Now change Mo’s words to “Could someone else send it?” and remove Jo’s reply. You have a request for help. Keep Jo’s existing commitment and flag the proposed handoff for clarification. Don’t move the task to Mo.",
        {
          intro: "If you use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " to dictate your own follow-up question, type the names and times from the checked record. Sensay can enter that question in a draft. You supply the evidence."
        }
      ]
    }
  ],
  cta: [
    "Move the",
    "deadline only.",
    "Suppose Mo later confirms Friday with the group. Update the date and add the new reference. Which timestamp still establishes who took over?"
  ],
  related: [
    "A271",
    "A277"
  ]
};
