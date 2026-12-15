import type { StorySource } from "./types";

export const story368: StorySource = {
  id: "A368",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Cross-platform testing",
  headline: [
    "Compare a dictation app",
    "on Mac, Windows and Linux"
  ],
  summary: "Separate published platform support from what you’ve verified on each computer. Repeat the same task on each supported setup and record success separately for capture, insertion and recovery. Keep an untested result distinct from a failed one.",
  cover: {
    type: "flowchart",
    title: "One acceptance test, three computers",
    steps: [
      {
        label: "Scope",
        detail: "Check OS release, processor, desktop session and app version."
      },
      {
        label: "Task",
        detail: "Dictate the same line into the same kind of field on each machine."
      },
      {
        label: "Evidence",
        detail: "Check capture, direct insertion, editing and recovery separately."
      },
      {
        label: "Verdict",
        detail: "Use passed, failed or untested. Mark hidden results unknown."
      }
    ]
  },
  lead: "Three download buttons can settle the first five minutes of a software trial. The interesting question for a library comes later. Can every shift leave the same kind of catalog note, even at the desk running Linux?",
  chapters: [
    {
      label: "The shortlist",
      title: "Write a row per machine",
      body: [
        {
          intro: "For example, the",
          link: "https://www.sensay.app/download",
          label: "Sensay download page",
          outro: " lists macOS 13 or later for Intel and Apple silicon, Windows 10 and 11 for x64 and Linux packages for x86_64 and ARM64. Record the actual installed version on each machine. For Linux, include the desktop and display session."
        },
        "Use a test catalog record. On each eligible computer, open the catalog’s Notes field. Dictate “Second copy has a torn jacket.” Finish and wait. Check whether the app captured speech, whether the complete line appeared directly and whether you can edit “torn” to “blue.” If the capture stage isn’t observable, mark it unknown."
      ]
    },
    {
      label: "A sample row",
      title: "Decide what counts",
      body: [
        "Imagine the Windows field stays blank, but the transcript can be copied from history into Notes. Record capture confirmed, direct insertion failed and manual recovery passed. Test recovery independently on each machine, even if direct insertion works.",
        "If the Linux desk is unavailable, leave that row untested. If manual transfer is acceptable, the Windows result may qualify. If every desk needs direct entry, the same observation becomes a reason to investigate that field before choosing."
      ]
    }
  ],
  cta: [
    "Ask the",
    "next shift.",
    "Give another tester the jacket sentence and a blank record. Can they reproduce the result on the least familiar machine?"
  ],
  related: [
    "A038",
    "A369"
  ]
};
