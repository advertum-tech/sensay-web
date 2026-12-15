import type { StorySource } from "./types";

export const story236: StorySource = {
  id: "A236",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Live demonstrations",
  headline: [
    "Dictate a technical demo script",
    "that follows the screen"
  ],
  summary: "Pair each action with the first visible result that makes your commentary true. Dictate the line in a separate note, then rehearse from the starting screen. Mark the places where you’ll wait or explain a delay.",
  cover: {
    type: "flowchart",
    title: "A search demo in a sample catalog",
    steps: [
      {
        label: "Run the search",
        detail: "Enter “linen” and choose Search."
      },
      {
        label: "Watch the results",
        detail: "Wait for “2 matches” and two product cards."
      },
      {
        label: "Dictate the line",
        detail: "“Here are the two linen designs.”"
      },
      {
        label: "Rehearse",
        detail: "Keep silent about the count until the old cards disappear and both new cards load."
      }
    ]
  },
  lead: "You tell a roomful of people there are two results. Six faces on the projector stare back. Suppose you’re showing a fabric catalog that keeps the old product photos on screen until the next search finishes.",
  chapters: [
    {
      label: "Script",
      title: "Give the presenter a cue",
      body: [
        "Set up a sample catalog with six designs, two of them linen. Run the search once without speaking. Watch the order in which the count and the cards change. Copy the exact button label into your notes.",
        "Switch to the notes and dictate what you want to tell the audience at each point. Stop dictation before going back to the search field. Add the stage directions with the keyboard so you can skip them when you speak.",
        {
          label: "Presenter copy · Edited by hand",
          template: "[Show six designs] We have six fabrics to choose from.\n[Type linen and click Search] I’ll narrow this down to linen.\n[Wait for 2 matches AND two cards] Here are the two linen designs.\n[If the old cards linger] The previous results are still on screen."
        }
      ]
    },
    {
      label: "Rehearsal",
      title: "Let the count arrive early",
      body: [
        "Reset the catalog to six designs. Run the demo again and pause when the counter changes. If you still see six photos, wait before saying “Here are the two linen designs.” If the cards never update, describe the mismatch and end the example there.",
        {
          intro: "This script gives you words to speak live. To review a capture you already made, check which sounds made it into the",
          storyId: "A288",
          label: "screen recording"
        }
      ]
    }
  ],
  cta: [
    "Delay the",
    "last card.",
    "Imagine one product card is slow to load. Rehearse what you’ll say while the counter shows two and the audience can see just one."
  ],
  related: [
    "A217",
    "A189"
  ]
};
