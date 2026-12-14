import type { StorySource } from "./types";

export const story091: StorySource = {
  id: "A091",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Windows troubleshooting",
  headline: [
    "Stop a dictation shortcut",
    "from triggering another app"
  ],
  summary: "If the shortcut could change real data, compare the two assignments without pressing it. Only in a safe test environment, try dictation with the suspected app closed, then open. If the extra action returns with that app, change one binding and verify both shortcuts in test mode.",
  cover: {
    type: "decision-tree",
    title: "If real data is at risk, compare bindings without pressing keys",
    question: "In a safe test with the suspected app fully closed, does the unwanted action still happen?",
    yes: {
      label: "Yes, it persists",
      detail: "Verify the app really quit. Check other shortcuts one at a time before changing anything."
    },
    no: {
      label: "No, it stops",
      detail: "Reopen in test mode. If the action returns, change one binding and retest both jobs safely."
    }
  },
  lead: "Each time you dictate a caption, a stopwatch starts. You can live with the floating clock until you discover that it’s logging the time against a client project.",
  chapters: [
    {
      label: "Reproduce",
      title: "Keep the test off the timesheet",
      body: [
        "If it’s running, stop the timer with its own controls and check whether it saved an entry. Follow your process for correcting time records. Reproduce this only with a dummy project or a safe test mode. If the action has real consequences, compare the two shortcut settings without pressing anything.",
        "Write down the timer’s start command and the dictation key. If they match and you have no safe test setup, use the binding instructions below and defer the live check. With both apps running in the safe setup, put the cursor in Notepad. Use your dictation shortcut to enter “Caption for the lobby.” Did the timer start too? Stop it before the next test."
      ]
    },
    {
      label: "Isolate",
      title: "Close the timer, keep the same field",
      body: [
        "Use the timer’s Exit or Quit command. A closed window may leave a tray app running. Check its icon and, if necessary, look in Task Manager. Leave unfamiliar processes alone.",
        "Repeat the caption in a fresh line. If dictation works alone, reopen the timer in test mode and try again. A returning stopwatch is good evidence of a conflict. If it never went away, check for a background helper or a separate shortcut utility. Record what you find."
      ]
    },
    {
      label: "Repair",
      title: "Move one command",
      body: [
        "Suppose both tools respond to the same binding and only the timer lets you edit it. Assign the timer an unused combination, keeping the old one written down. If neither tool allows changes, keep the conflicting tool closed during dictation when practical."
      ]
    }
  ],
  cta: [
    "Test both",
    "directions.",
    "Only in test mode, dictate a caption while the timer stays still. Confirm that the new command starts the stopped timer while the mic stays off. Otherwise compare settings only."
  ],
  related: [
    "A079",
    "A032"
  ]
};
