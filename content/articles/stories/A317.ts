import type { StorySource } from "./types";

export const keyboard: StorySource = {
  id: "A317",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "How dictation works",
  headline: ["What dictation leaves", "to the keyboard"],
  summary: "Dictation can put words at the cursor. Choosing a field, selecting the right passage, formatting it and approving an action still require a way to control the app.",
  coverPlacement: "afterFirstChapter",
  lead: "Try to change the second “blue” in a sentence. You’ll find out how much work is hiding in the word “second.”",
  cover: {
    type: "mind-map", title: "Four decisions around a single word", topic: "One edit",
    branches: [
      { label: "Navigate", detail: "Which draft and which field?" },
      { label: "Select", detail: "Which occurrence of “blue”?" },
      { label: "Format", detail: "Should the new word be bold?" },
      { label: "Commit", detail: "Save a draft or send it?" },
    ],
  },
  chapters: [
    {
      label: "The word",
      title: "A blue door and a blue bicycle",
      body: [
        "Imagine you’re writing directions for a houseguest. The street has two identical houses. You’ve given your friend a small detail to help them pick yours.",
        { quote: "Look for the blue door with the blue bicycle leaning against it." },
        "You glance outside. Your flatmate has ridden off on the blue bike. The one left by the door is yellow.",
        "The entire writing job now fits into two syllables. Say “yellow” with the cursor at the end of the line and you may get a perfectly spelled word sitting in a very peculiar place.",
      ],
    },
    {
      label: "The address",
      title: "The hard part is pointing",
      body: [
        "Try the sentence in an empty note. Select the second “blue” using whatever input method you prefer. Type “yellow” over it. Read the sentence back and make sure the door is still blue.",
        "Now undo that edit. Put the cursor on a fresh line and dictate the whole corrected sentence. For a short line, starting again can be pleasantly simple. In the middle of a long paragraph, finding the right word may be worth the effort.",
        { intro: "In a longer passage, try", storyId: "A168", label: "dictating one complete thought at a time", outro: ". It gives you a smaller area to search when a detail changes." },
        "The same distinction holds if you use voice for both jobs. A voice control tool that supports selection needs a way to identify the target. An ordinary text field receiving the words “select the second blue” may simply acquire four more words.",
      ],
    },
    {
      label: "The send",
      title: "A perfectly useful pause",
      body: [
        "You can make the door stand out in bold if your editor supports it. You can paste the sentence into the chat, check which guest you’re writing to and decide whether to send it. Each choice takes place around the sentence.",
        "That last pause earns its keep. Look outside once more. Is the yellow bike likely to stay there until your guest arrives?",
        { quote: "Look for the blue door with the brass number 14." },
      ],
    },
  ],
  cta: ["Try the edit", "both ways.", "Dictate the directions in a blank note. Change one word by hand, then try speaking the whole line again."],
  related: ["A168", "A056"],
};
