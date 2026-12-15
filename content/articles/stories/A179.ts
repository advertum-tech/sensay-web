import type { StorySource } from "./types";

export const story179: StorySource = {
  id: "A179",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Support replies",
  headline: [
    "Dictate a support reply",
    "without reading out private notes"
  ],
  summary: "Find the customer’s question and verify the answer in the ticket before dictating. Keep internal comments out of the recording. Draft in a permitted field, then check the recipient and whether the reply will be public.",
  cover: {
    type: "before-after",
    title: "What the customer needs to know",
    before: {
      label: "Unsafe draft to avoid",
      text: "The replacement left today. Our internal note says to watch for repeat claims.",
      highlight: "Our internal note says to watch for repeat claims."
    },
    after: {
      label: "Customer reply",
      text: "Your replacement left today. You can follow it under Orders → Track package.",
      highlight: "Orders → Track package"
    }
  },
  lead: "“Has the replacement shipped?” sits above a long thread. The shipment scan is three screens down. Beside it, an agent has left a private comment about an earlier claim. Reading the thread aloud would put both into the same recording.",
  chapters: [
    {
      label: "The evidence",
      title: "Check the event first",
      body: [
        "In this example shop a new label appears before the carrier collects the parcel. Look for an acceptance scan. A label alone supports “We created the label”, while a pickup scan supports “The replacement left”. Check the date against the customer’s order.",
        "Open the customer view if your support system provides one. Verify the tracking path there. An agent-only link may work perfectly for you and fail for the customer."
      ]
    },
    {
      label: "The recording",
      title: "Start from a blank draft",
      body: [
        {
          intro: "Use only approved tools and a private place. Leave names, account numbers and risk notes out of the spoken draft. If voice input is allowed,",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " can enter a short sentence in a focused field. Stop recording before you reopen the ticket."
        },
        {
          label: "Example with a confirmed pickup",
          template: "Your replacement left today. You can follow it under Orders → Track package. If the tracking page still shows the original order, reply here and I’ll check the replacement."
        }
      ]
    },
    {
      label: "The audience",
      title: "Verify the reply mode",
      body: [
        "Confirm the customer, order and public reply setting. Read the draft once from the customer’s side. Replace “today” if the date has rolled over and remove any promise you cannot keep. If private details entered an unapproved tool, follow your team’s incident procedure."
      ]
    }
  ],
  cta: [
    "Check the",
    "first sentence.",
    "Point to the scan that supports it. If you only have a label, correct the reply before it leaves the queue."
  ],
  related: [
    "A183",
    "A344"
  ]
};
