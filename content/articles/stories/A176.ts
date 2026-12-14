import type { StorySource } from "./types";

export const speech: StorySource = {
  id: "A176",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Editing by ear",
  headline: ["What to cut from", "a dictated sentence"],
  summary: "When editing a dictated sentence, keep the correction and cut the abandoned thought. Replace vague words like “that” with the thing you meant.",
  cover: {
    type: "before-after", title: "A change of plan, in writing",
    before: { label: "As spoken", text: "Meet me by the ticket office. Wait, that’s closed. Let’s meet at the clock instead, the big one upstairs.", highlight: "Meet me by the ticket office. Wait, that’s closed." },
    after: { label: "As sent", text: "Meet me at the big clock upstairs. The ticket office is closed.", highlight: "the big clock upstairs" },
  },
  lead: "On the phone, “wait” takes a fraction of a second to undo an entire sentence. On the page, the first sentence is still there.",
  chapters: [
    {
      label: "The correction",
      title: "A very accurate piece of bad writing",
      body: [
        "Imagine the friend you’re meeting at the station. On a call they hear your voice stop, hesitate and start again. By the time you hang up, they have a picture of a clock in their head.",
        "Now send the same words as a message. The first line fits neatly into a notification. Your friend pockets the phone and heads for the ticket office. The transcript could have caught every word correctly.",
        "Find the spot where you changed your mind and ask which instruction survived. Put that one where a hurried reader will see it.",
        { intro: "The same trick works when you", storyId: "A028", label: "dictate an email", outro: ". If the deadline moved from Friday to Thursday, which day would someone see in a one-line preview?" },
      ],
    },
    {
      label: "The loose ends",
      title: "Give “that” its name back",
      body: [
        "Delete the first sentence of the station message and the next line begins, “Wait, that’s closed.” What’s closed? You’ve removed the noun that held the explanation together.",
        "Sometimes the answer is to lose the explanation too. A friend arriving at this station for the first time only needs the clock. Someone you’ve met at the ticket office every Friday for a year will appreciate knowing why the plan changed.",
        "One more small repair brings “the big one upstairs” next to “clock.” A listener can hang on for the extra detail. A reader looking around a crowded station will be glad to get it all at once.",
      ],
    },
    {
      label: "The voice",
      title: "Some repetitions have earned their place",
      body: [
        "Try reading “I walked and walked” with the second “walked” missing. Keep both. That second one gives the sentence its distance.",
        "In “I walked to, I walked to the station,” you’re hearing a restart. One copy can go.",
        "Read the message aloud once more, in the voice you’d use with the person who’ll receive it. Our friend at the station might appreciate one last line.",
        { quote: "Meet me at the big clock upstairs. The ticket office is closed. I’ll be the one waving both arms." },
        "That’s the bit your friend will recognize.",
      ],
    },
  ],
  cta: ["Write it", "as you’d say it.", "Dictate a message to a friend and see which words you keep."],
  related: ["A029", "A421"],
};
