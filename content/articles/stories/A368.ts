import type { StorySource } from "./types";

export const story368: StorySource = {
  id: "A368",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Cross-platform testing",
  headline: [
    "Compare a dictation app",
    "on Mac, Windows and Linux"
  ],
  summary: "Test the same sentence on each computer. Score microphone capture, automatic insertion, editing and recovery separately. A transcript can survive in history even when the editor stays blank.",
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
          outro: " lists macOS 13 or later for Intel and Apple silicon, Windows 10 and 11 for x64 and Linux packages for x86_64 and ARM64. Record the actual installed version on each machine. For Linux, include the desktop and display session.",
        },
        "Use a test catalog record. On each eligible computer, open the catalog’s Notes field. Dictate “Second copy has a torn jacket.” Finish and wait. Check whether the app captured speech, whether the complete line appeared directly and whether you can edit “torn” to “blue.” If the capture stage isn’t observable, mark it unknown.",
      ],
    },
    {
      label: "The jacket",
      title: "What survived reopening the history database?",
      body: [
        "On December 16, 2026, we used Sensay’s Mac transcription and history code with a temporary database. We generated “Second copy has a torn jacket” with the synthetic Samantha voice on macOS 26.6.2 and passed the same WAV file to two local speech servers on an M3 Pro.",
        {
          intro: "Both",
          storyId: "A361",
          label: "local configurations",
          outro: " returned all six words. We wrote each response to a separate entry, closed the database and reopened it. Both entries still contained the full sentence. That confirms the text survived reopening this test database. It leaves microphone capture, paste, editing and recovery through the desktop UI open.",
        },
        {
          figure: {
            type: "comparison",
            title: "Desktop checks for the same catalog note",
            criterion: "Build to test",
            options: [{ label: "Capture and direct insertion" }, { label: "Editing and recovery" }],
            rows: [
              {
                label: "Mac 0.3.1",
                values: [
                  "Microphone and active field untested. Both local services returned the words from a file.",
                  "Database readback passed for both entries. Editing and copying from History untested.",
                ],
              },
              {
                label: "Windows 0.3.1 x64",
                values: ["Untested. Record the Windows build and editor.", "Untested. Check editing and the available recovery path."],
              },
              {
                label: "Linux 0.2.1",
                values: [
                  "Untested. Record the distribution, desktop and X11 or Wayland.",
                  "Untested. Try editing and recovering the sentence separately.",
                ],
              },
            ],
          },
        },
      ],
    },
    {
      label: "A sample row",
      title: "Decide what counts",
      body: [
        "Imagine a tester sees a blank Notes field and finds the complete sentence in the app’s history. If the tester can copy it back, the record reads “capture passed, automatic insertion failed, manual recovery passed.” Change “torn” to “blue” to settle the editing column.",
        "If the Linux desk is unavailable, leave that row untested. If manual transfer is acceptable, that partial result may qualify. If every desk needs direct entry, the same observation becomes a reason to investigate that field before choosing.",
        {
          label: "One record per computer",
          template: "OS and build / processor / desktop session —\nApp version / speech service / catalog editor —\nMicrophone capture —\nAutomatic insertion into Notes —\nEdited torn to blue —\nRecovered the original jacket line —\nSteps needed by the next shift —",
        },
      ],
    },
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
