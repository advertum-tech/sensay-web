import type { StorySource } from "./types";

export const story350: StorySource = {
  id: "A350",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Support requests",
  headline: [
    "Keep the original recording",
    "out of a support request"
  ],
  summary: "Remove the private attachment from your unsent draft and reproduce the error with a fresh, harmless sample. In Sensay for Mac 0.3.1 the History report button sends the row’s recording and text immediately. Leave the original row unreported. Deleting local history is a separate choice.",
  cover: {
    type: "flowchart",
    title: "Build a replacement example",
    steps: [
      {
        label: "Exclude the original",
        detail: "Start a clean request with no private clip, copied thread or recording link."
      },
      {
        label: "Record a test",
        detail: "Use invented content and check that the same mistake appears."
      },
      {
        label: "Review the draft",
        detail: "Check the intended words, actual result and every attachment before sharing."
      }
    ]
  },
  lead: "Suppose your work dictation turns “fifteen” into “fifty.” The clip also includes a customer’s address. Changing the address to a row of dots in an email leaves a perfectly audible address in the attachment.",
  chapters: [
    {
      label: "Two decisions",
      title: "Remove the right copy",
      body: [
        "In an unsent support draft, use the attachment’s remove control and check that its name and link are gone. If you’re unsure what a form retains, start a new text-only request in an approved channel. A file already uploaded may need separate follow-up with the provider.",
        "In Sensay for Mac 0.3.1, avoid “Report a mistake in the text” on the private entry, even with Local selected. If you also intend to discard the local entry and are allowed to do so, save needed text first. In History, verify the row and choose “Delete, with the recording” only when ready to lose both.",
        "That command acts immediately and attempts to remove the audio. Check that the row is gone. That observation can’t verify file deletion or retract a previous submission."
      ]
    },
    {
      label: "A replacement",
      title: "Keep the difficult sound",
      body: [
        "In a quiet room, use the same permitted tool, language and mic. Say “The toy train has fifteen wheels.” If you get “fifty,” you can describe the same substitution with a new subject. If you get fifteen, report that you couldn’t reproduce it with the harmless sample.",
        {
          label: "Text-only example for a reproduced error",
          template: "App and version — [name and version tested]\nI said “The toy train has fifteen wheels.”\nI got “The toy train has fifty wheels.”\nThe number changed from 15 to 50. This is a new test with invented material. No recording is attached."
        },
        "Fill in the app name and version. Replace both sentences and both numbers with your verified result. Review the attachment list and quoted thread again. If a recording is needed and approved, use only a verified new clip and update the attachment statement."
      ]
    }
  ],
  cta: [
    "Check the",
    "number pair.",
    "Read the two sentences against 15 and 50 and verify that the draft claiming “No recording” has an empty attachment list."
  ],
  related: [
    "A343",
    "A116"
  ]
};
