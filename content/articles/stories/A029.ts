import type { StorySource } from "./types";

export const firstDraft: StorySource = {
  id: "A029",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Writing practice",
  headline: ["Speak your", "first draft"],
  summary: "Write down three questions your reader might ask. Dictate a short answer under each one, then move the most useful sentence to the top.",
  cover: {
    type: "flowchart", title: "From a reader’s question to an opening line",
    steps: [
      { icon: "field", label: "Ask", detail: "When can I pick up a drill?" },
      { icon: "voice", label: "Speak", detail: "“Well, if you come by Friday, you’ve got all weekend.”" },
      { icon: "text", label: "Edit", detail: "Borrow a drill on Friday and keep it all weekend." },
    ],
  },
  lead: "You can spend half an hour looking for an opening sentence and then say it perfectly when someone asks what you’re working on.",
  chapters: [
    {
      label: "Three questions",
      title: "Give yourself someone to answer",
      body: [
        "Suppose you’re writing for a neighborhood newsletter about a tool library. The title is sitting at the top of a very empty page. Your neighbor has a shelf to put up on Saturday and no drill.",
        "What would that neighbor ask you across the fence? Write the questions down with a blank line after each one.",
        { label: "The neighbor’s questions", template: "Can I borrow a drill?\n\nWhen can I pick it up?\n\nWhen is it due back?" },
        "Click under the easiest question. In Sensay, hold your shortcut, speak the answer and release the key. Wait for the words to appear before moving to the next gap.",
        "For the pickup question, you might say, “Well, if you come by Friday, you’ve got all weekend.” For the other two, a few words will do. “Yes, the tool library lends drills.” “Bring it back when the library opens on Monday.”",
      ],
    },
    {
      label: "One paragraph",
      title: "Read it without the questions",
      body: [
        "Take out the questions and the opening “Well.” The neighbor cares about finishing the shelf this weekend. Put Friday near the front, then close with the return time.",
        { quote: "Need a drill this weekend? Borrow one from the tool library on Friday and return it when the library opens on Monday." },
        "The library in this example is imaginary. For a real one, confirm the opening hours and loan period. If you’re unsure while dictating, say “check opening time” and keep talking. Search for “check” before you send the draft.",
        { intro: "Read the paragraph aloud once more. If you hear yourself saying “Friday, sorry, Thursday,”", storyId: "A176", label: "edit the correction", outro: " so your neighbor knows which day to show up." },
        { label: "For your next draft", template: "What is my reader trying to do?\n\nWhat do they need before they start?\n\nWhen will they need to act?" },
        "Try this with the next empty page you face. If you can answer one question on the phone, you already have enough for a first paragraph.",
      ],
    },
  ],
  cta: ["Start with", "one answer.", "Copy the three questions into a note. Put the cursor under the easiest one and dictate a sentence."],
  related: ["A028", "A227"],
};
