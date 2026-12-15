import type { StorySource } from "./types";

export const story116: StorySource = {
  id: "A116",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Linux logs",
  headline: [
    "Find one failed dictation",
    "in the Linux journal"
  ],
  summary: "Note the failed attempt’s local time and time zone. Filter the journal to that app and a short interval, then follow one attempt tag. Share only the necessary events after removing speech, personal details and private addresses.",
  cover: {
    type: "before-after",
    title: "A fictional log excerpt, edited by hand",
    before: {
      label: "Raw excerpt",
      text: "10:16:02 [4af1] text: Call Mia\n10:16:03 [4af1] paste failed\n10:16:08 [64bc] recording started",
      highlight: "Call Mia"
    },
    after: {
      label: "Edited by hand",
      text: "10:16:02 [4af1] text: [removed]\n10:16:03 [4af1] paste failed",
      highlight: "[removed]"
    }
  },
  lead: "The newest log line says recording started. Support is asking why your editor stayed empty five seconds earlier. The newest line belongs to your next attempt.",
  chapters: [
    {
      label: "The window",
      title: "Keep the first look local",
      body: [
        "Suppose the empty editor appeared at 10:16:03 local time on May 6, 2026. On a system with a user journal, the following read-only query looks for Sensay messages around that moment. Replace both dates and times with your own. Keep the output private.",
        {
          label: "Sensay for Linux 0.2.1 with journald",
          template: "journalctl --user -t sensay --since \"2026-05-06 10:15:55\" --until \"2026-05-06 10:16:10\" --no-pager"
        },
        {
          intro: "The",
          link: "https://www.freedesktop.org/software/systemd/man/latest/journalctl",
          label: "journalctl filters",
          outro: " limit the results by user journal, identifier and time. If you get nothing, check the date, time zone and app identifier. Sensay can log to standard error alone if the journal is unavailable. An empty query leaves the cause open."
        }
      ]
    },
    {
      label: "The attempt",
      title: "Keep the sequence and remove the words",
      body: [
        "In the simplified example, tag 4af1 has text at 10:16:02 followed by a paste error one second later. The recording at 10:16:08 has tag 64bc. Omit that unrelated line. The first two events tell support to examine insertion.",
        "Prepare a new plain text excerpt. Replace “Call Mia” with “[removed]” by hand. Check the rest for usernames, device names, file paths, server addresses and secrets. Replace identifying tags consistently if needed. Avoid attaching the full log or a screenshot of the terminal.",
        "Include the date, time zone, app version and a description of the affected field. If the matching tag instead ends in a connection error with no text, report that sequence and leave the paste diagnosis out."
      ]
    }
  ],
  cta: [
    "Follow",
    "one tag.",
    "Find every occurrence of 4af1 in the sample and check that your edited excerpt contains no part of the spoken request."
  ],
  related: [
    "A343",
    "A157"
  ]
};
