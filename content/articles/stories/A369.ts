import type { StorySource } from "./types";

export const story369: StorySource = {
  id: "A369",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "App compatibility",
  headline: [
    "Test dictation in",
    "your five everyday apps"
  ],
  summary: "Choose one real field in each app. For each field, test a short line, a longer passage and the ability to edit the result without sending it. Record manual workarounds separately from direct insertion.",
  cover: {
    type: "flowchart",
    title: "Run this once per field",
    steps: [
      {
        label: "Focus",
        detail: "Use a safe draft. Confirm the caret and remove a test letter."
      },
      {
        label: "Short line",
        detail: "Finish one take. Check that the right field received it."
      },
      {
        label: "Longer take",
        detail: "Use an empty draft in the same field. Check the start, middle and end."
      },
      {
        label: "Edit",
        detail: "Change one word and record how the text arrived."
      }
    ]
  },
  lead: "A project manager’s list might say Mail, Notes, Slack, a browser and a spreadsheet. “Browser” is almost useless here. It could mean the search bar or a customer comment box with an editor of its own.",
  chapters: [
    {
      label: "The five rows",
      title: "Write down a destination",
      body: [
        "Try an unaddressed email body, a private note, an unsent chat draft, a practice comment field and an empty spreadsheet cell in edit mode. Substitute your own five. Avoid anything that submits automatically or exposes a live record.",
        "For each, click into the field. Type and remove a test letter. Start with “Fabric samples arrived.” Stop and check the result. In a separate empty draft in that same field, dictate the longer sample below as a single take.",
        {
          label: "Longer test line",
          template: "The fabric samples arrived on Monday. We tried both patterns under the window. Keep the striped card and send the dotted one back."
        }
      ]
    },
    {
      label: "A useful result",
      title: "Mark the first difference",
      body: [
        "Wait for insertion without switching windows. Compare the whole sample, including Monday, the window and which card goes back. Change “Monday” to “Tuesday” by hand. Record short, long and edit results for each field.",
        "If the browser comment fails, copy a checked transcript from your tool if available. Try a manual paste where allowed. Label that workaround separately. A pass in the browser’s search bar cannot clear the comment field.",
        "Use a separate sheet for a second computer. If the comment box works on your Mac but fails on your Windows laptop, merging the results would hide which setup needs attention."
      ]
    }
  ],
  cta: [
    "Choose the",
    "hardest field.",
    "Repeat the long sample there after reopening the app. A second failure in the same place gives you a specific example to investigate."
  ],
  related: [
    "A368",
    "A165"
  ]
};
