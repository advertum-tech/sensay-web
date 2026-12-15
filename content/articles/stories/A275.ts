import type { StorySource } from "./types";

export const story275: StorySource = {
  id: "A275",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Transcript review",
  headline: [
    "Redact a meeting transcript",
    "for the people who will read it"
  ],
  summary: "Work on a separate copy. Remove names and contact details, then look for combinations of facts that would identify someone to this audience. Inspect the exported file, including its hidden information, before deciding whether to share it.",
  cover: {
    type: "before-after",
    title: "A maintenance request for a wider audience",
    before: {
      label: "Original example",
      text: "On her birthday, Mina, the only evening potter at Birch Street, reported a jammed door.",
      highlight: "On her birthday, Mina, the only evening potter at Birch Street,"
    },
    after: {
      label: "Limited summary",
      text: "A participant reported a jammed door.",
      highlight: "A participant"
    }
  },
  lead: "Suppose the maintenance team needs a count of faulty doors across a network of studios. The transcript names the person who reported one. Replacing Mina with “Participant 4” leaves an evening potter, a street and a birthday. A colleague might need only one of those clues.",
  chapters: [
    {
      label: "The audience",
      title: "Decide what the recipient needs to do",
      body: [
        "For a count, a short summary may be enough. Keep the original in its approved location. Make a separate working copy in an approved workspace and reduce the passage to the issue. If a repair crew needs the location, give it to the authorized crew through the appropriate channel.",
        {
          intro: "The",
          link: "https://ukdataservice.ac.uk/learning-hub/data-producer-support/preparing-data-for-sharing-and-reuse/anonymising-data-and-protecting-participants/anonymisationfortextdata/",
          label: "UK Data Service guidance on text data",
          outro: " explains how combinations of indirect identifiers can reveal a person. Look beyond the obvious names. A recurring nickname in another interview can connect two otherwise ordinary stories."
        }
      ]
    },
    {
      label: "The export",
      title: "Inspect the file a recipient would get",
      body: [
        {
          intro: "Use your organization’s approved redaction process. Avoid covering live text with a rectangle. Check the exported copy for each removed term, including variations. Inspect comments, properties, tracked changes, attachments and links back to the original. The",
          link: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/security/disclosing-documents-to-the-public-securely/",
          label: "ICO checklist on hidden information",
          outro: " is useful here."
        },
        "A failed search for “Mina” proves very little on its own. Have a second authorized reader try to identify the person from the remaining story. If the context gives them away, reduce the detail again or withhold the passage."
      ]
    }
  ],
  cta: [
    "Change the",
    "recipient.",
    "A local studio has only one member. Would “a participant” still protect the reporter if the file name included that studio? Check the file name too."
  ],
  related: [
    "A277",
    "A268"
  ]
};
