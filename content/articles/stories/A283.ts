import type { StorySource } from "./types";

export const story283: StorySource = {
  id: "A283",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Subtitle files",
  headline: [
    "Turn a plain transcript",
    "into SRT subtitles"
  ],
  summary: "Play the matching video to mark when each phrase starts and ends. In a plain text file, give every cue a number, a time range and a short line of text. Separate cues with blank lines, save as .srt and check the timing in a player.",
  cover: {
    type: "anatomy",
    title: "Two lines from a weaving lesson",
    labels: [
      "Cue number",
      "Display interval",
      "Spoken line"
    ],
    examples: [
      {
        label: "First instruction",
        parts: [
          "1",
          "00:00:02,500 --> 00:00:04,500",
          "Lift the blue thread."
        ]
      },
      {
        label: "Second instruction",
        parts: [
          "2",
          "00:00:05,000 --> 00:00:07,500",
          "Pass the shuttle through."
        ]
      }
    ]
  },
  lead: "“Lift the blue thread. Pass the shuttle through.” Suppose a weaving instructor pauses to let the class see the gap. A sentence break tells you where to split the words. It can’t tell you how long the instructor waits.",
  chapters: [
    {
      label: "Timing",
      title: "Watch the lesson with a clock",
      body: [
        "Play the final cut. In this example “Lift” starts at 2.5 seconds and the phrase ends at 4.5. “Pass” starts at 5 and the second instruction ends at 7.5. Mark those four points. If your player rounds to whole seconds, use a video editor that shows finer times.",
        {
          intro: "Follow the",
          link: "https://loc.gov/preservation/digital/formats/fdd/fdd000569.shtml",
          label: "SubRip format",
          outro: ". Write hours, minutes and seconds with two digits each, then a comma and three digits for milliseconds. Keep the two hyphens and greater-than sign between times."
        },
        {
          label: "Save as weaving.srt in UTF-8",
          template: "1\n00:00:02,500 --> 00:00:04,500\nLift the blue thread.\n\n2\n00:00:05,000 --> 00:00:07,500\nPass the shuttle through.\n\n"
        }
      ]
    },
    {
      label: "Playback",
      title: "Try following the instructions without sound",
      body: [
        {
          intro: "Save as plain text and check that the filename didn’t acquire an extra .txt. Open the video. In",
          link: "https://docs.videolan.me/vlc-user/desktop/3.0/en/gettingstarted/desktopoverview/windows_and_linux/menu_bar.html",
          label: "VLC 3 on Windows or Linux",
          outro: ", use the Subtitle menu to add the file and select its track."
        },
        {
          figure: {
            type: "flowchart",
            title: "Check the two cues",
            steps: [
              {
                label: "Number the blocks",
                detail: "Keep the blank line before cue 2."
              },
              {
                label: "Load the SRT",
                detail: "Choose the matching video cut and enable the new track."
              },
              {
                label: "Listen once",
                detail: "“Lift” starts at 2.5 seconds. “Pass” starts at 5."
              },
              {
                label: "Watch silently",
                detail: "Read each instruction in time. Check the half-second gap after “thread.”"
              }
            ]
          }
        },
        "Play at normal speed. If a longer instruction wraps awkwardly, break it at a phrase boundary. If you still can’t read it in time, split it into two timed cues at a natural pause and renumber the rest. Check both new intervals against the recording."
      ]
    }
  ],
  cta: [
    "Pause at",
    "4.75 seconds.",
    "The first instruction should have cleared and the second should still be waiting."
  ],
  related: [
    "A285",
    "A284"
  ]
};
