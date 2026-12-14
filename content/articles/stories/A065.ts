import type { StorySource } from "./types";

export const story065: StorySource = {
  id: "A065",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Mac workflow",
  headline: [
    "Switch Mac apps",
    "between dictations"
  ],
  summary: "Keep the destination field active until you see the words. With Sensay for Mac, releasing the recording key ends capture. Insertion can happen later, so finish the first line before switching apps and placing a new cursor.",
  cover: {
    type: "flowchart",
    title: "One line per window",
    steps: [
      {
        label: "Choose",
        detail: "Click in a blank line in the first app."
      },
      {
        label: "Speak",
        detail: "Hold the recording key, say one line and release."
      },
      {
        label: "Wait",
        detail: "Stay in that field until the text appears. If it’s missing, check History before retrying."
      },
      {
        label: "Switch",
        detail: "Verify the line, change apps and set a new insertion point."
      }
    ]
  },
  lead: "The recipe goes in Notes. The grocery list goes in TextEdit. “Fold the lemon zest into the batter” would be an unusual thing to bring home from the store.",
  chapters: [
    {
      label: "Two windows",
      title: "Put both drafts in sight",
      body: [
        "Set up a new unshared note and a blank TextEdit document side by side. Give the note a title, “Lemon cake,” then press Return. Type “Shopping” in TextEdit and start a fresh line there too.",
        {
          intro: "If you’ve already configured",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " on your Mac, click below Lemon cake. Hold your activation key, wait for recording, speak the sentence about zest and release. Keep your hands off Command + Tab until the sentence is visible."
        }
      ]
    },
    {
      label: "The handoff",
      title: "Look for the last word",
      body: [
        "Sensay for Mac 0.3.1 uses the clipboard and a simulated paste to deliver the result. The frontmost app can change between the end of recording and that paste. Seeing both windows on the screen gives you a way to check the destination.",
        "Once you can see “batter” in Notes, switch to TextEdit. Click under Shopping and dictate “Two lemons.” Wait again. You should now have a recipe step on one side and an ingredient on the other."
      ]
    },
    {
      label: "A slow result",
      title: "Leave the shopping list alone",
      body: [
        "If the first line never arrives, check History from the Sensay menu once processing finishes. This version skips automatic insertion when the result reaches the paste step more than 15 seconds after release. If the words are there, check both drafts for a late copy before transferring the missing line manually."
      ]
    }
  ],
  cta: [
    "Check both",
    "windows.",
    "Read the two lists separately. Only the ingredient should travel to the store."
  ],
  related: [
    "A140",
    "A139"
  ]
};
