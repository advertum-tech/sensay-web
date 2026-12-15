import type { StorySource } from "./types";

export const story053: StorySource = {
  id: "A053",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "After a call",
  headline: [
    "Dictate meeting notes",
    "from memory"
  ],
  summary: "After a call, dictate your own recap into a blank note. Separate the decision, the person responsible and the deadline from anything still in doubt. Check uncertain details with a participant before treating them as agreed.",
  cover: {
    type: "before-after",
    title: "A decision and one loose end",
    before: {
      label: "Spoken example",
      text: "We chose the revised plan. Mina will send the floor plan by Tuesday. I think the side door was approved.",
      highlight: "I think the side door was approved."
    },
    after: {
      label: "Edited by hand",
      text: "Decision — Use the revised plan.\nAction and owner — Mina will send the floor plan.\nDue — Tuesday.\nOpen — Was the side door approved?",
      highlight: "Was the side door approved?"
    }
  },
  lead: "You close the call and reach for the next invitation. In ten minutes you may remember that everybody discussed a side door and forget whether anybody agreed to use it.",
  chapters: [
    {
      label: "A minute alone",
      title: "Say what you can support",
      body: [
        "Imagine the group chose a revised floor plan. You know Mina agreed to send it by Tuesday. You remember a discussion of the side door and can’t recall the outcome.",
        {
          intro: "Click in a blank note. If you use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, speak your own recollection and release. Hosted recognition sends what you say to a speech service, so keep private details out unless the route is approved. This captures your recap after the call. It can’t establish who said what during the meeting."
        }
      ]
    },
    {
      label: "The record",
      title: "Keep the uncertainty visible",
      body: [
        "You might say “We chose the revised plan. Mina will send the floor plan by Tuesday. I think the side door was approved.” Edit by hand. Write the decision first and put the door in a separate question. Use an exact calendar date once you’ve verified which Tuesday was meant.",
        {
          label: "Recap to check",
          template: "Decision: \nAction and owner: \nDue date and time zone if relevant: \nOpen question: \nWho can confirm it:"
        },
        "For this call, “Was the side door approved?” belongs beside the name of the person who can verify access. If no one accepted that job, write “unassigned”. Naming the person who sent the plan would imply a second commitment."
      ]
    },
    {
      label: "The follow-up",
      title: "Ask one answerable question",
      body: [
        "Send the participant who chaired the call a short question about the door through your usual approved channel. If the answer changes the plan, update the decision with its source and date. Until then, a colleague should be able to work on the plan without assuming the door is available."
      ]
    }
  ],
  cta: [
    "Cover the",
    "open question.",
    "Can you still see who sends the plan and when? If either detail disappears, move it into the action line."
  ],
  related: [
    "A262",
    "A404"
  ]
};
