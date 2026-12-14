import type { StorySource } from "./types";

export const segment: StorySource = {
  id: "A168",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Dictation practice",
  headline: ["How much should you", "dictate at once?"],
  summary: "Start with one complete thought you can check in a single read. Keep conditions with the actions they change. Split the next take when you move to a new subject or need to look something up.",
  cover: {
    type: "decision-tree", title: "Where to let go of the key",
    question: "Is the thought complete and easy to check?",
    yes: { label: "Finish the take", detail: "Release the shortcut and check the sentence before starting the next thought." },
    no: { label: "What’s in the way?", detail: "Finish a short condition you know. Complete but dense? Stop and check it in parts. Lost your place or need to look something up? Stop first." },
  },
  lead: "“Meet me at the ferry terminal unless…” is a fine place to take a breath. It’s a terrible place to leave a message.",
  chapters: [
    {
      label: "One thought",
      title: "Give “unless” somewhere to land",
      body: [
        "Click into an empty note. Hold your Sensay shortcut and say the first line below. Release the key and see if a friend could decide where to go from that line alone.",
        { quote: "Meet me at the ferry terminal unless the crossing is canceled, in which case I’ll meet you at the bus station." },
        "You could use two shorter sentences within the same take. “Meet me at the ferry terminal. If the crossing is canceled, meet me at the bus station.” Either way, both destinations and the reason to switch are there when you check the text.",
        "What if you’ve already added three transfers and their departure times? You’ve finished the thought. Release the key and check the route one leg at a time. Next time, give each leg its own take.",
        "If you lose your place or need to look up the ticket number, release the key first. Read back what you have, then pick up where you left off.",
      ],
    },
    {
      label: "Two tries",
      title: "Try a longer stretch on purpose",
      body: [
        "Add two more details to the travel plan. You have the tickets on your phone. Your friend is bringing the bikes. Try dictating the whole arrangement once, then try it again with a break after the destinations.",
        { intro: "On each pass,", storyId: "A361", label: "time the wait after you release the key", outro: ". If the pauses after tiny fragments add up, join two sentences that belong together. If you have to reconstruct where the bus comes in, shorten the next take." },
        "Time your edits too, including the trip back to the booking confirmation. A longer take can save you two pauses and still cost you a minute of untangling the route.",
        "The same trick works in a different kind of story. You might get through a whole paragraph of scenery in one breath, then stop after a one-word reply to check who said it.",
      ],
    },
  ],
  cta: ["Keep the", "exception.", "Read your travel note once. If the ferry is canceled, where will your friend go?"],
  related: ["A203", "A360"],
};
