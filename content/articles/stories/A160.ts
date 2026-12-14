import type { StorySource } from "./types";

export const numbers: StorySource = {
  id: "A160",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  updatedAt: "2026-12-14T17:23:36Z",
  topic: "Proofreading",
  headline: ["Dictating dates,", "prices and quantities"],
  summary: "Say the month by name, give each number a unit and spell out whether a price is per item or for the whole order. Check the written figures against the original before sending.",
  cover: {
    type: "before-after", title: "Rental quote · June 5 · 15 chairs · USD 12.50 each",
    before: { label: "Spoken draft", text: "Fifteen chairs for five six at twelve fifty.", highlight: "five six at twelve fifty" },
    after: { label: "Checked by hand", text: "15 chairs for June 5 at $12.50 per chair.\nChair subtotal — $187.50.", highlight: "June 5 at $12.50 per chair" },
  },
  lead: "“Twelve fifty” could be what you pay for a chair. It could also be when the truck is coming.",
  chapters: [
    {
      label: "The source",
      title: "Check the date against the rental quote",
      body: [
        "Suppose you’re organizing a courtyard concert. A rental quote says “June 5 · 15 chairs · USD 12.50 each.” Someone asks you to send the details to the volunteer collecting them.",
        "Say “five six” aloud. You might mean June 5. Your volunteer might read 5/6 as May 6. Here, the rental quote gives us the answer. If the quote itself says only 5/6, ask the organizer before you commit to a date.",
        "Click in a draft and say the whole thought. “We need fifteen chairs for June fifth. Each chair costs twelve dollars and fifty cents.” Leave the final formatting until the words are on screen.",
      ],
    },
    {
      label: "The check",
      title: "Give every number a partner",
      body: [
        "Read from the right edge of the note back toward the left. What does $12.50 buy? One chair. How many chairs? Fifteen. Which booking? June 5. This little detour makes you look at each figure on its own.",
        "Multiply 15 by $12.50 and you get $187.50 for the chairs. Suppose the rental company also charges $20 for delivery. The chair subtotal stays at $187.50, but the bill comes to $207.50. Check the full quote before you tell anyone how much to bring.",
        { intro: "A total can look perfectly plausible even with the wrong quantity. This is a good place to", storyId: "A360", label: "audit a polished draft", outro: ". Compare 15 with the booking itself. Multiplying the same mistaken quantity twice will give you the same mistaken answer." },
      ],
    },
    {
      label: "The message",
      title: "Leave the pickup time open",
      body: [
        { label: "A checked message", template: "Please collect 15 chairs for the June 5 concert. The rate is USD 12.50 per chair, or USD 187.50 for all 15. I’m still waiting for the pickup time." },
        "The volunteer now has a quantity to count and a price to check. Nobody has to be at the rental desk at 12:50.",
      ],
    },
  ],
  cta: ["Try saying", "twelve fifty.", "Say it once as a pickup time and once as a price per chair. Could the volunteer tell which is which?"],
  related: ["A056", "A197"],
};
