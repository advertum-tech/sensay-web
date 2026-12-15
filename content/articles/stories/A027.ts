import type { StorySource } from "./types";

export const codingLoop: StorySource = {
  id: "A027",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  updatedAt: "2026-12-15T16:23:33Z",
  topic: "Developer workflows",
  headline: ["Vibe coding", "by voice"],
  summary: "Dictate one visible change and a way to check it. Read the prompt before sending, try the resulting behavior yourself and tell the coding assistant exactly where it differs from what you asked for.",
  cover: {
    type: "flowchart", title: "One change to a recipe timer",
    steps: [
      { icon: "voice", label: "Describe", detail: "Add 30 seconds to the timer." },
      { icon: "text", label: "Review", detail: "Keep the paused state." },
      { icon: "field", label: "Try it", detail: "Pause at 0:40. Add 30 seconds." },
      { icon: "key", label: "Follow up", detail: "Report whether 1:10 holds." },
    ],
  },
  lead: "You’re making a kitchen timer. You click “+30 sec” to give the onions a little longer. The timer, which you’d paused to answer the door, starts counting down again.",
  chapters: [
    {
      label: "Ask",
      title: "Describe the moment at the stove",
      body: [
        "Try this with a small timer project you can run locally. Start in an unsent prompt or a blank note. Hold your Sensay shortcut and describe the change as if someone else were looking at the screen with you.",
        { quote: "Put a button next to Pause that adds thirty seconds and starts it again. Actually, if I’ve paused it, leave it paused. It should keep running if it was already running." },
        { intro: "Release the shortcut and", storyId: "A176", label: "remove the instruction you took back", outro: ". Read just the verbs. “Start” is still in the first sentence." },
        { label: "The first request", template: "Add a +30 sec button beside the existing timer controls. Each click adds 30 seconds to the remaining time. Keep a paused timer paused and a running timer running. Leave Reset alone.\n\nShow me the change and tell me how to try both states." },
      ],
    },
    {
      label: "Try",
      title: "Watch the second after the click",
      body: [
        "Check the proposed change before running it. Look for edits outside the timer. If you see a new storage system or an unrelated change to the recipe list, ask why it’s needed before accepting it.",
        "In the local preview, pause at 0:40 and add 30 seconds. The display should show 1:10. Wait a few seconds. A screenshot taken right after the click would miss a timer that quietly starts running.",
        "Now resume and click again while it counts down. The extra time should appear and the countdown should continue. Try Reset once to see whether it still behaves as it did before.",
      ],
    },
    {
      label: "Reply",
      title: "Give the assistant the missing second",
      body: [
        "Suppose only the paused case fails. Keep the part that worked in your follow-up. It gives you something to check after the next change.",
        { label: "A follow-up for this failure", template: "Paused at 0:40, I clicked +30 sec once. The display showed 1:10, then 1:09. It should hold at 1:10 until I resume. Adding time while running already works. Please fix the paused case and check both states." },
        { intro: "Run the same two checks again. If you want to tidy the code once the timer works,", storyId: "A227", label: "ask for that as a separate change", outro: "." },
      ],
    },
  ],
  cta: ["Talk through", "one click.", "Dictate what the screen should show right after a click and what should still be true a moment later."],
  related: ["A226", "A168"],
};
