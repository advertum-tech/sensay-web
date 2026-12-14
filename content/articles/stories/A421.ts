import type { StorySource } from "./types";

export const office: StorySource = {
  id: "A421",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Office life",
  headline: ["When the whole", "office dictates"],
  summary: "Coworkers nearby can hear a draft you may never send. Try a talking table, a quiet table and a private spot for sensitive conversations.",
  coverPlacement: "afterFirstChapter",
  cover: {
    type: "mind-map", title: "Four questions for the people sharing a desk", topic: "One room",
    branches: [
      { label: "Sound", detail: "Whose sentence can you hear?" },
      { label: "Privacy", detail: "Who else heard the name?" },
      { label: "Comfort", detail: "Can you still think out loud?" },
      { label: "Etiquette", detail: "Was that question for you?" },
    ],
  },
  lead: "“Could you make that a little warmer?” Three people look up. One reaches for the thermostat. You were editing a rejection email.",
  chapters: [
    {
      label: "The room",
      title: "Five ways to start an email",
      body: [
        "Imagine a Tuesday morning at a shared table. A designer is talking through changes to a checkout screen. The person beside her is drafting a job description. Across the table, a third colleague is trying out five openings for the same email, each beginning with your name.",
        "You could put on headphones. By the time you find them, you’ve already heard four versions the writer meant to throw away.",
        "This gets particularly odd with a prompt. You might ask for a kinder way to tell someone their proposal needs work. Everyone nearby gets to hear the blunt version first.",
      ],
    },
    {
      label: "The mask",
      title: "A very personal phone booth",
      body: [
        { intro: "In a", label: "discussion on Hacker News", link: "https://news.ycombinator.com/item?id=48383050", outro: ", someone who dictated at home described switching back to typing in cafés and at work. Would anyone wear a mask with a microphone inside it, they wondered, if it kept their words from carrying across the room?" },
        "It was a design idea. What struck us was the size of the proposed phone booth. We’d gone from a room with a door to something you could strap to your face.",
        "There’s a cheaper piece of office equipment worth trying first. A sign on a table.",
      ],
    },
    {
      label: "The experiment",
      title: "Who has to move?",
      body: [
        "The easy answer is to send the speaker to a booth. Now suppose they rely on voice input for most of the day. They’ve effectively been given a desk at which they can’t write. Asking everyone else to wear headphones for eight hours has a similar flaw.",
        "For one week, put a “Talk here” sign on one table and reserve another for quiet work. Let people change seats as the work changes. Keep a private place available for names, feedback and anything a client wouldn’t expect the room to hear.",
        { intro: "At the talking table, agree on a cue for interruptions. If someone is wearing headphones and", storyId: "A363", label: "holding down a dictation key", outro: ", give them a moment to finish before asking a question." },
        "On Friday, ask who had to keep packing up a laptop. That answer will tell you something useful about where the next desk should go.",
      ],
    },
  ],
  cta: ["Try the", "talking table.", "Pick a sentence you’re happy for a neighbor to hear. Dictate it into a blank note in Sensay."],
  related: ["A028", "A176"],
};
