import type { StorySource } from "./types";

export const story413: StorySource = {
  id: "A413",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Accessibility",
  headline: [
    "Dictate alt text",
    "for an image you can inspect"
  ],
  summary: "Look at the image and read the surrounding page first. Say what a reader would miss without the image. Keep the details that serve this page and check each one against what you can actually see.",
  cover: {
    type: "before-after",
    title: "Venue photo — ramp to a blue door left of the steps, person outside",
    before: {
      label: "Generic draft",
      text: "A beautiful photo of a building with a person outside.",
      highlight: "beautiful"
    },
    after: {
      label: "Alt text for finding the entrance",
      text: "A ramp leads to the blue door to the left of the front steps.",
      highlight: "to the left of the front steps"
    }
  },
  lead: "Picture a photograph of a hall. A ramp leads to a blue door left of the steps. A volunteer in a red apron stands by the entrance holding a basket of apples. The hall and a harvest festival both want to use that photo.",
  chapters: [
    {
      label: "The page",
      title: "Decide what the picture contributes",
      body: [
        "On the venue’s directions page the reader is trying to locate the ramp. The blue door and the position relative to the steps help. The basket can go. The picture alone cannot confirm the slope or whether the door is unlocked.",
        "On a festival page introducing volunteers, try “A volunteer in a red apron holds a basket of apples outside the hall.” Use “volunteer” only if the page or an approved caption establishes the role. Otherwise say “person”."
      ]
    },
    {
      label: "The field",
      title: "Dictate the description you chose",
      body: [
        {
          intro: "In the image editor’s alt text field, speak the sentence and stop. If you use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", you supply the description by inspecting the picture yourself. Check left and right in the displayed crop. A mirrored version changes the directions."
        },
        {
          intro: "Follow the",
          link: "https://www.w3.org/WAI/tutorials/images/",
          label: "W3C guidance for image purpose",
          outro: ". If the picture adds no information beyond nearby text and serves no function, use the editor’s decorative option or an empty alt attribute. A linked image may instead need a description of its destination."
        },
        "If the photo serves as a button, try reading its label as an action, such as “Open the entrance map”. If you commission a new illustration, keep the drawing instructions separate. Write its alt text only after checking what the finished picture shows."
      ]
    }
  ],
  cta: [
    "Hide the",
    "photograph.",
    "Read the directions with the alt text in place. Can you identify the correct door without hearing about the apples?"
  ],
  related: [
    "A235",
    "A246"
  ]
};
