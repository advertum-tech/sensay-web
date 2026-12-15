import type { StorySource } from "./types";

export const story246: StorySource = {
  id: "A246",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Image prompts",
  headline: [
    "Dictate an image prompt",
    "with a precise position"
  ],
  summary: "Anchor the object to a fixed point in the frame and describe the view. When you ask for a change, repeat the details you want to keep. Inspect the returned image against both parts of the request.",
  cover: {
    type: "anatomy",
    title: "Moving a spoon in a product shot",
    labels: [
      "Subject and view",
      "Placement",
      "Keep fixed"
    ],
    examples: [
      {
        label: "Initial scene",
        parts: [
          "Overhead view of a blue cup and one spoon.",
          "The spoon is on the viewer’s left of the cup.",
          "White tabletop, cup centered, cup handle pointing down."
        ]
      },
      {
        label: "Revised scene",
        parts: [
          "Overhead view of a blue cup and one spoon.",
          "The spoon is on the viewer’s right of the cup.",
          "White tabletop, cup centered, cup handle pointing down."
        ]
      }
    ]
  },
  lead: "“Put the spoon on the other side.” In the next picture the spoon has moved. So has the handle, and there are now two cups. Which part of the original request did you expect the image tool to remember?",
  chapters: [
    {
      label: "The reference",
      title: "Describe the frame you can see",
      body: [
        "Imagine drawing a vertical line through the middle of the cup. Say which half should contain the spoon, using the viewer’s perspective. If the entire utensil must be visible, include that detail.",
        {
          intro: "When you use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", click in the image tool’s prompt field, hold the shortcut while you speak and release. Sensay enters the wording. You choose the reference image and submit the request in the image tool."
        },
        {
          label: "Revision for a tool that accepts a reference",
          template: "Use the supplied overhead photo. Move the single spoon to the viewer’s right of the cup, entirely in frame. Keep one blue cup in the center with its handle pointing toward the bottom edge. Keep the white tabletop and the overhead view."
        }
      ]
    },
    {
      label: "The result",
      title: "Check the quiet part of the prompt",
      body: [
        "Compare the original and the result side by side. Count the cups and spoons. Cover the spoon and look at the handle. If it points upward, the revision failed a constraint even if the spoon moved correctly."
      ]
    }
  ],
  cta: [
    "Reverse one",
    "direction.",
    "Change “right” to “left” in the revision. Read it back and point to the edge the handle should still face."
  ],
  related: [
    "A413",
    "A243"
  ]
};
