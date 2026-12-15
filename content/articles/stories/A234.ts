import type { StorySource } from "./types";

export const story234: StorySource = {
  id: "A234",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Migration plans",
  headline: [
    "Explain a data migration",
    "with dictation"
  ],
  summary: "State which copy people can edit at each stage. Dictate the dependencies, the result that blocks the switch and the last point when the team can safely return to the original. Spell out what changes after the first new edit.",
  cover: {
    type: "mind-map",
    title: "Moving a photo catalogue while edits are paused",
    topic: "Archive cutover",
    branches: [
      {
        label: "Before copying",
        detail: "Pause catalogue edits. Keep the original as the source of truth."
      },
      {
        label: "Compare",
        detail: "Match each photo ID and caption in both copies."
      },
      {
        label: "Stop",
        detail: "Block the switch for any missing, extra or duplicate ID or changed caption."
      },
      {
        label: "Return",
        detail: "While edits remain paused, point readers back to the original if verification fails."
      }
    ]
  },
  lead: "The old catalogue has 800 photographs. The new one has 800 photographs. The first reviewer opens a picture of the pier and finds a caption about a railway station.",
  chapters: [
    {
      label: "Before recording",
      title: "Name the promise you can check",
      body: [
        "In this example the photos stay where they are. We’re moving a catalogue with one unique photo ID and one caption per row. The editor can pause changes while readers browse. The catalogue owner can switch which copy they see.",
        "Dictate the dependency first. If the editor can’t confirm the pause, the copy waits. Have the owner check for missing, extra or duplicate IDs and compare captions by ID. Even a single difference blocks the switch."
      ]
    },
    {
      label: "At the switch",
      title: "Say when the fallback expires",
      body: [
        "Record the next part as instructions for review. After a clean comparison, the owner switches readers to the new catalogue while edits remain paused. A reviewer opens the pier entry and checks the public caption. Any failure sends readers back to the original. The editor keeps changes paused until the owner confirms the active copy.",
        "On success the editor opens the new copy for changes. From then on it is authoritative. Once it contains a new edit, pointing back to the original could lose that edit. Stop and ask the owner to reconcile the copies before considering a return."
      ]
    }
  ],
  cta: [
    "Trade two",
    "captions.",
    "Swap the pier and station captions in a paper example. Identify the check that catches the swap even though both row counts still say 800."
  ],
  related: [
    "A232",
    "A225"
  ]
};
