import type { StorySource } from "./types";

export const story175: StorySource = {
  id: "A175",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Final checks",
  headline: [
    "Proofread a dictated message",
    "before you send it"
  ],
  summary: "Check the message against its source for names, numbers and negatives. Then check the actual recipient and read the instruction as if you had to carry it out. Keep the message in drafts if a detail is still uncertain.",
  cover: {
    type: "mind-map",
    title: "Four checks for one dispatch",
    topic: "Before Send",
    branches: [
      {
        label: "Recipient",
        detail: "Which Maya is in the To field?"
      },
      {
        label: "Name",
        detail: "Is this the Harbor Street site or Harbor Road?"
      },
      {
        label: "Quantity",
        detail: "Does the order say 16 or 60?"
      },
      {
        label: "Exception",
        detail: "Did the word “not” survive?"
      }
    ]
  },
  lead: "“Deliver sixty chairs to Harbor Road. Use the rear entrance.” The sentence is perfectly smooth. According to the booking sheet, following it would put too many chairs at the wrong building through a door that should stay clear.",
  chapters: [
    {
      label: "A comparison",
      title: "Keep the source within sight",
      body: [
        "Use this fictional booking sheet as the reference. The contact is Maya Chen at the arts center. The site is Harbor Street. The order is for 16 chairs. The instruction reads “Do not use the rear entrance.”",
        "In an unsent draft, compare each fact separately. Replace “sixty” with “16” and “Road” with “Street.” Copy the full sentence about the entrance. Now read it aloud, stressing “not.” Spelling checks alone won’t tell you which street was booked."
      ]
    },
    {
      label: "The envelope",
      title: "Check the person after the words",
      body: [
        "For a real message, inspect the full address behind the recipient name against your contact record. If two people are called Maya Chen, confirm the organization and address before choosing one. Don’t guess from the first suggestion.",
        "Try the corrected message as a driver. It tells you where to go and which entrance to avoid. If you also need a specific door for unloading, ask for that detail before adding it."
      ]
    }
  ],
  cta: [
    "Count the",
    "chairs again.",
    "Cover the booking sheet. Read the corrected quantity, site and restriction back from the draft. Uncover the sheet and match all three, then verify the recipient."
  ],
  related: [
    "A160",
    "A172"
  ]
};
