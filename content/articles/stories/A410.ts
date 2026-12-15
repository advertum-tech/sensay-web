import type { StorySource } from "./types";

export const story410: StorySource = {
  id: "A410",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Inventory",
  headline: [
    "Dictate inventory descriptions",
    "one physical item at a time"
  ],
  summary: "Read the tag on the object in front of you. Scan or type its exact code into the item field, then dictate its name and visible condition. Check the saved record against the tag before picking up the next object.",
  cover: {
    type: "anatomy",
    title: "Two folding stools",
    labels: [
      "Item",
      "Observed condition",
      "Tag entered by hand"
    ],
    examples: [
      {
        label: "First record",
        parts: [
          "Green folding stool",
          "Small tear at the front left corner as seated",
          "ST-018"
        ]
      },
      {
        label: "Second record",
        parts: [
          "Green folding stool",
          "White paint on the right leg as seated",
          "ST-081"
        ]
      }
    ]
  },
  lead: "Suppose two green stools come back from a photo shoot. You can describe either one in seconds. A single transposed digit would put the repair note on the wrong stool.",
  chapters: [
    {
      label: "One tag",
      title: "Put the second stool out of reach",
      body: [
        "Start a fresh record. Scan ST-018 into the code field or type it from the label. Compare each character, including the zero. Check the active field again after scanning. If the scanner submitted the row, find the saved record by its tag before adding words.",
        "Click in the description field and speak “Green folding stool. Small tear at the front left corner as you sit.” Wait for the text. If your app has separate fields for name and condition, enter each phrase separately."
      ]
    },
    {
      label: "Two records",
      title: "Find the damaged one by code",
      body: [
        {
          label: "Example inventory entries · Edited by hand",
          template: "ST-018 — Green folding stool — Small tear at front left corner as seated.\nST-081 — Green folding stool — White paint on right leg as seated."
        },
        "Save the first record and match it to the tag again. Repeat for ST-081. Then put both stools together. Look up ST-081 and point to the paint. Search for “tear” and confirm that the result carries ST-018.",
        "If both tags read ST-018, set the second item aside for identification. A better description won’t fix a duplicate key. Keep observations separate from judgments about whether the equipment is fit for use."
      ]
    }
  ],
  cta: [
    "Read the",
    "last digits.",
    "With the tag still in view, compare 018 with the saved code from right to left."
  ],
  related: [
    "A408",
    "A405"
  ]
};
