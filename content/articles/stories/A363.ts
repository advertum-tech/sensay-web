import type { StorySource } from "./types";

export const shortcut: StorySource = {
  id: "A363",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Choosing a shortcut",
  headline: ["Push to talk", "or toggle?"],
  summary: "In Sensay on macOS and Linux, hold the key to dictate and release it to stop. In apps with a toggle mode, press once to start and again to stop.",
  cover: {
    type: "comparison", title: "Two ways to start and stop dictation", criterion: "Action",
    options: [{ label: "Push to talk", gesture: "hold" }, { label: "Toggle", gesture: "toggle" }],
    rows: [
      { label: "Start", values: ["Press and hold", "Press once"] },
      { label: "Speak", values: ["Keep holding", "Let go"] },
      { label: "Stop", values: ["Release", "Press again"] },
      { label: "Watch for", values: ["A clipped ending", "An open mic"] },
    ],
  },
  lead: "Your thumb is resting on a shortcut key. Halfway through a sentence, you need both hands to unfold a sheet of paper.",
  chapters: [
    {
      label: "Short replies",
      title: "Can you hear the last word?",
      body: [
        "Push to talk works much like a walkie-talkie. It suits a conversation with gaps. Dictate a reply, lift your finger, read the thread again and record another line when you’re ready.",
        "In Sensay on macOS or Linux, open Settings and look for Activation key. Click in a blank draft, hold that key and say, “I can meet you by the north entrance.” Finish the last sound before lifting your finger.",
        { intro: "Check that “entrance” made it onto the screen. If the whole line is missing,", storyId: "A139", label: "look for it in History", outro: " before changing the way you press the key." },
      ],
    },
    {
      label: "Hands busy",
      title: "Try turning the page",
      body: [
        "Now describe something on the back of a piece of paper. Turn it over while you speak. How much of your attention went to the shortcut?",
        "If you often need both hands, a tool with toggle recording may suit you better. Tap the shortcut, turn the sheet over, finish your thought and tap again. You can pause to find a number without keeping a finger on the keyboard.",
        "The tradeoff becomes obvious when a colleague walks over. With a toggle, taking your hand off the keyboard leaves the microphone open. Find the recording indicator ahead of time and stop the recording before you answer.",
        "For quick replies, pick the gesture that lets you stop without thinking. For a stack of documents, pick the one that lets you turn the page. Check your app’s time limit before settling in for a long take.",
      ],
    },
  ],
  cta: ["Try a short", "push-to-talk reply.", "Hold your Sensay shortcut through the last syllable. Release it and check the last word."],
  related: ["A421", "A029"],
};
