import type { StorySource } from "./types";

export const story223: StorySource = {
  id: "A223",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Technical design",
  headline: [
    "Dictate a design outline",
    "with a clear boundary"
  ],
  summary: "Trace one input to one output. Say which component owns each step, name the dependencies outside it and leave an explicit question wherever the team still has a choice. Add exact interface names after dictating.",
  cover: {
    type: "mind-map",
    title: "A thumbnail service under review",
    topic: "Image resize worker",
    branches: [
      {
        label: "Boundary",
        detail: "Accept an image reference and target width. Return a thumbnail reference. Upload stays outside."
      },
      {
        label: "Components",
        detail: "A reader fetches the image. A resizer writes a small copy."
      },
      {
        label: "Dependency",
        detail: "The storage service must allow the read and the write."
      },
      {
        label: "Open question",
        detail: "Should another request for the same photo at the same width reuse the thumbnail?"
      }
    ]
  },
  lead: "A review starts with a drawing of three boxes. Twenty minutes later two engineers are still arguing about who owns the upload form. The resize worker will never see that form.",
  chapters: [
    {
      label: "One request",
      title: "Start after the upload",
      body: [
        "In a rough note, dictate “A photograph already exists in storage. The worker receives a reference and a target width.” Stop there. Put the upload form under “Outside” before continuing. That small placement lets a reviewer challenge the boundary early.",
        "For the example, use a target width of 160 pixels. Say what gets read, what gets written and what the caller receives. Copy any actual field names from the interface contract."
      ]
    },
    {
      label: "The missing answer",
      title: "Follow the same photo twice",
      body: [
        {
          label: "Outline for design review",
          template: "Input — stored photo reference and target width.\nInside — the reader fetches the photo. The resizer scales it, writes the thumbnail and returns its reference.\nOutside — uploading the original and displaying the result.\nDependency — storage access for both objects.\nFailure — if the read fails, report it. Skip the resize and write. Return no thumbnail reference.\nOpen — on a second request for the same photo at 160 pixels, should we reuse the previous result?"
        },
        {
          intro: "Check a different width. A 320-pixel request is a separate output in this design. That observation narrows the reuse question without answering it. Capture the eventual choice in a",
          storyId: "A222",
          label: "decision record",
          outro: " after review."
        }
      ]
    }
  ],
  cta: [
    "Trace a",
    "missing photo.",
    "If the first read fails, can you point to what the caller gets and which step must never run?"
  ],
  related: [
    "A231",
    "A221"
  ]
};
