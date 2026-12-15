import type { StorySource } from "./types";

export const story303: StorySource = {
  id: "A303",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "CRM notes",
  headline: [
    "Dictate a CRM note",
    "after a customer conversation"
  ],
  summary: "Open the contact record and check a second identifier before you dictate. State the confirmed request and the next action in your own words. Verify which records will receive the note before saving.",
  cover: {
    type: "anatomy",
    title: "Two contacts with the same name",
    labels: [
      "Contact",
      "Confirmed fact",
      "Next step"
    ],
    examples: [
      {
        label: "Harbor Books",
        parts: [
          "Alex Chen at Harbor Books",
          "Requested a sample shelf label in blue.",
          "Rae will email a proof on 8 July."
        ]
      },
      {
        label: "Harbor Press",
        parts: [
          "Alex Chen at Harbor Press",
          "Asked for the dimensions of the label roll.",
          "Dev will send the specification on 10 July."
        ]
      }
    ]
  },
  lead: "Search finds two people called Alex Chen. Both work with shelf labels. The most recent activity is on the printing company’s record, yet today’s call was with the bookshop.",
  chapters: [
    {
      label: "The match",
      title: "Use a second identifier",
      body: [
        "Open the invitation or original message and match the full email address with the contact record in your CRM. Check the organization too. If you cannot distinguish the two people, keep the note in an approved draft until you can."
      ]
    },
    {
      label: "The note",
      title: "Keep the request separate from a sale",
      body: [
        "Use only voice tools approved for the information involved. In this fictional example, open Harbor Books and choose the note action. Speak the request after the conversation, with the cursor in the note body. Stop and check the color. Read the owner and date from the follow-up you agreed.",
        {
          label: "Internal note for Harbor Books",
          template: "Alex requested a blue shelf-label sample. No order was placed. Rae will email a proof on 8 July."
        },
        {
          intro: "In",
          link: "https://knowledge.hubspot.com/records/manually-log-activities-on-records",
          label: "HubSpot",
          outro: ", review the associated records before choosing Save note. A deal or company may be attached alongside the contact. Confirm the note appears on the intended timeline and check who needs a separate follow-up task."
        },
        "If you keep your contact log in Airtable, check the company in the row before opening its long text field. Two rows can share the same name there too."
      ]
    }
  ],
  cta: [
    "Search for",
    "the proof.",
    "Reopen the bookshop contact and locate the blue sample, Rae and 8 July in the same note. The printer’s roll dimensions belong elsewhere."
  ],
  related: [
    "A180",
    "A304"
  ]
};
