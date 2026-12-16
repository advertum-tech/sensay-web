import type { StorySource } from "./types";

export const story369: StorySource = {
  id: "A369",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "App compatibility",
  headline: [
    "Test dictation in",
    "your five everyday apps"
  ],
  summary: "Test a short line and a longer passage in five actual fields. Check line breaks and edits as well as insertion. In a spreadsheet, keep the cursor inside one cell and check its neighbors after a multiline take.",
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
          template: "The fabric samples arrived on Monday. We tried both patterns under the window. Keep the striped card and send the dotted one back.",
        },
      ],
    },
    {
      label: "The line break",
      title: "A difference you miss by counting words",
      body: [
        "On December 16, 2026, we sent both samples through Sensay’s Mac transcription code to two local speech services. We used the synthetic Samantha voice on macOS 26.6.2 at 165 words per minute. Both returned the three words of the short sample. On the longer one, both kept Monday and the instruction to return the dotted card.",
        {
          intro: "The",
          storyId: "A361",
          label: "two local services",
          outro: " disagreed about the breaks. Parakeet joined the last two sentences with a comma. Whisper put each sentence on a separate line. Here are the replies with whitespace trimmed at the ends of each line and the internal line breaks preserved.",
        },
        {
          label: "Parakeet TDT 0.6B v3",
          template: "The fabric samples arrived on Monday. We tried both patterns under the window, keep the striped card and send the dotted one back.",
        },
        {
          label: "Whisper small Q5_1",
          template: "The fabric samples arrived on Monday.\nWe tried both patterns under the window.\nKeep the striped card and send the dotted one back.",
        },
        "These are replies before insertion. Try pasting the second sample into a disposable spreadsheet cell in edit mode. Did the sentences stay together? If you use paste to check the formatting, record it as a manual test. Then run dictation separately.",
      ],
    },
    {
      label: "A useful result",
      title: "Mark the first difference",
      body: [
        "Wait for insertion without switching windows. Compare the whole sample, including Monday, the window and which card goes back. Change “Monday” to “Tuesday” by hand. Record short, long and edit results for each field.",
        {
          label: "Five destinations on one computer",
          template: "OS and version —\nDictation app, version and service —\nRecord app version, short take, long take and edit.\nUse direct, manual, failed or untested for insertion.\n\nMail · draft body —\nNotes · private note —\nSlack · unsent draft —\nSafari · comment box —\nNumbers · one cell in edit mode —",
        },
        "If the browser comment fails, copy a checked transcript from your tool if available. Try a manual paste where allowed. Label that workaround separately. A pass in the browser’s search bar cannot clear the comment field.",
        "Use a separate sheet for a second computer. If the comment box works on your Mac but fails on your Windows laptop, merging the results would hide which setup needs attention.",
        "We haven’t tested these five live fields. Check one detail in each. Mail must keep the recipient blank. Notes must keep Monday. Slack must leave the draft unsent. The browser comment belongs in the box you selected. In Numbers, look one row below for any part of the order that escaped the cell.",
      ],
    },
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
