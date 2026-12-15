import type { StorySource } from "./types";

export const story418: StorySource = {
  id: "A418",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Inside Sensay",
  headline: [
    "Parakeet on GTX 1070 cards",
    "through two dashboard views"
  ],
  summary: "Our GPU panel names six GTX 1070 cards and shows the Parakeet TDT 0.6B v3 model on a visible row. A separate service panel reports six ready workers. Those counts alone can’t tell you which worker used which card.",
  cover: {
    type: "architecture",
    title: "How a Parakeet request is routed",
    from: {
      label: "Sensay API",
      detail: "Reads the model selection in a recording request.",
      icon: "desktop"
    },
    to: {
      label: "Parakeet service",
      detail: "The destination when the request selects Parakeet.",
      icon: "server"
    },
    request: "Audio to recognize",
    response: "Recognition result"
  },
  lead: "Six ready workers, six loaded models and six GPU rows. It’s tempting to line them up in a neat little table. Put worker zero on GPU zero and keep going. There’s a column missing from that table.",
  chapters: [
    {
      label: "The cards",
      title: "Read across a single device",
      body: [
        {
          image: "/blog/sensay-gpu-panel.jpg",
          alt: "A panel headed Per-GPU, 6 × GTX 1070, lists devices 0 through 5 and a model row for GPU 0.",
          caption: "The per-device view. Look below the activity charts for the model identifier on row 0."
        },
        "The model line reads nvidia/parakeet-tdt-0.6b-v3. Keep the suffix when you make a comparison. It lets another person distinguish the model shown here from another release with Parakeet in the name.",
        "Now move up to Chunks/min by GPU. Rows 1 and 3 each show 0.211 over the five-minute window. A fraction here makes sense for a rate. It would be a strange way to count the pieces of a single recording."
      ]
    },
    {
      label: "The service",
      title: "Two panels, two kinds of evidence",
      body: [
        {
          intro: "The Sensay API routes a request by model. In the",
          storyId: "A419",
          label: "service health view",
          outro: ", the panel headed parakeet-onnx shows the version string “v0.1.0 ort 1.23.2 cuda 12.6.3”. That line gives us software labels for the displayed service. It doesn’t tell us which device handled an individual request."
        },
        {
          figure: {
            type: "anatomy",
            title: "What to copy into a setup note",
            labels: [
              "Source",
              "Visible labels",
              "Still needed"
            ],
            examples: [
              {
                label: "Per-device view",
                parts: [
                  "GPU panel, model table, row 0",
                  "6 × GTX 1070. Row 0 shows nvidia/parakeet-tdt-0.6b-v3.",
                  "Which worker used that device during a given request?"
                ]
              },
              {
                label: "Service view",
                parts: [
                  "parakeet-onnx health and version tiles",
                  "6 workers ready, 6 models loaded, ort 1.23.2, cuda 12.6.3.",
                  "Which model build and device was each worker assigned?"
                ]
              }
            ]
          }
        }
      ]
    },
    {
      label: "The missing column",
      title: "What would settle the mapping?",
      body: [
        "For a reproducible account, I’d want a row that joined a worker identifier to a device identifier for the same run. I’d also need the model export and the audio used for the test. Without that join, a one-to-one assignment is a guess.",
        "There’s a practical consequence if you own a single GTX 1070. This screenshot is evidence of a particular configuration in use. Dividing a service-wide rate by six won’t predict the time your card would take to transcribe a clip."
      ]
    }
  ],
  cta: [
    "Try filling",
    "one row.",
    "Write the model beside GPU 0, then try to name its worker from these panels. Leave that cell open until you have a record linking the two."
  ],
  related: [
    "A417",
    "A378"
  ]
};
