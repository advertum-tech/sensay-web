import type { StorySource } from "./types";

export const story231: StorySource = {
  id: "A231",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "API examples",
  headline: [
    "Dictate API documentation",
    "and keep the JSON exact"
  ],
  summary: "Paste a known request into your draft. Dictate what the caller wants, then explain each field beside its exact spelling. Check types and limits against the contract before anyone copies the example.",
  cover: {
    type: "comparison",
    title: "A fictional photo export",
    criterion: "Check",
    options: [
      {
        label: "Speak the meaning"
      },
      {
        label: "Copy from the contract"
      }
    ],
    rows: [
      {
        label: "Action",
        values: [
          "Create a photo export.",
          "POST /v1/exports"
        ]
      },
      {
        label: "Selection",
        values: [
          "Choose one album by its ID.",
          "\"albumId\": \"al_7\""
        ]
      },
      {
        label: "Limit",
        values: [
          "Return at most 25 photos per export.",
          "\"limit\": 25"
        ]
      },
      {
        label: "Captions",
        values: [
          "Leave out captions for this request.",
          "\"includeCaptions\": false"
        ]
      }
    ]
  },
  lead: "A developer reads “include captions, false” and types a perfectly valid piece of JSON. The service rejects it. A pair of quotation marks turned a switch into a piece of text.",
  chapters: [
    {
      label: "The request",
      title: "Put the example above the microphone",
      body: [
        "In a fictional photo service, the export endpoint requires an album ID, a whole number from 1 through 25 and a caption switch. Copy the method and path into the heading. Put only the request body in the box a reader can copy.",
        {
          label: "Example body for POST /v1/exports",
          template: "{\n  \"albumId\": \"al_7\",\n  \"limit\": 25,\n  \"includeCaptions\": false\n}"
        }
      ]
    },
    {
      label: "The explanation",
      title: "Read the sample as a customer",
      body: [
        "With the sample visible, dictate “Get up to 25 photos from the album without their captions.” Now paste each key into the prose. The value of albumId picks the collection. The limit caps the number returned, even if the album contains more. Setting includeCaptions to false leaves the text out.",
        {
          intro: "The",
          link: "https://www.rfc-editor.org/info/rfc8259/",
          label: "JSON specification",
          outro: " distinguishes the boolean false from the string \"false\". Both can pass a syntax check. Only the boolean matches this example’s contract."
        },
        "For your own docs, take a second pass from the reader’s end. Compare the copied body with a known good example, including the capital C. Replace any private identifiers with approved sample values."
      ]
    }
  ],
  cta: [
    "Try the",
    "small album.",
    "An album holds nine photos. Does your description make it clear that a limit of 25 can still return nine?"
  ],
  related: [
    "A223",
    "A033"
  ]
};
