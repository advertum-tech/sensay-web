import type { StorySource } from "./types";

export const story254: StorySource = {
  id: "A254",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "AI conversations",
  headline: [
    "Dictate a follow-up",
    "that points to the right answer"
  ],
  summary: "Identify the earlier answer with a short quotation or a distinctive heading. Dictate one new question and repeat only the condition that still matters. If the assistant cannot see the earlier turn, include the relevant passage.",
  cover: {
    type: "before-after",
    title: "Which second option?",
    before: {
      label: "Starting over",
      text: "We discussed the fair, the stall, the signs, the menu and the prices. What about the second option?"
    },
    after: {
      label: "A specific follow-up",
      text: "In the sign ideas, you called option two “Try a spoonful.” Would it still work if we offer samples only after noon?",
      highlight: "Try a spoonful."
    }
  },
  lead: "There are two numbered lists in the chat. The second sign says “Try a spoonful.” The second menu item is tomato soup. “Can we use the second one?” could get you a very good answer about soup.",
  chapters: [
    {
      label: "An anchor",
      title: "Copy the few words that matter",
      body: [
        "Find the sign list and copy the slogan into a blank note. Type “In the sign ideas, you called option two” before the quotation. Place the cursor after the closing quotation mark and type a space. With your dictation tool, add “Would it still work if we offer samples only after noon?” Stop and check that the question follows the quote.",
        "Keep the time condition close. The assistant can now discuss whether a morning visitor might expect a sample immediately. Retelling the story of the stall would add little."
      ]
    },
    {
      label: "When the thread changes",
      title: "Give the reader enough to answer",
      body: [
        "In a new conversation, the phrase “you called option two” loses its reference. Try “Evaluate this proposed sign for a food stall.” Paste the slogan, then add the question about noon. Include any relevant length limit if you want replacement wording.",
        "If an earlier answer also used “Try a spoonful” for an email subject, specify the physical sign. If neither source is available, ask for a new suggestion instead of relying on an unseen list."
      ]
    }
  ],
  cta: [
    "Hide the",
    "old messages.",
    "Read the question alone. Could someone tell you’re asking about a sign and when samples start, without reading the menu?"
  ],
  related: [
    "A257",
    "A243"
  ]
};
