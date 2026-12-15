import type { StorySource } from "./types";

export const story285: StorySource = {
  id: "A285",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Subtitle repair",
  headline: [
    "Fix subtitle timing",
    "without rewriting the lines"
  ],
  summary: "Compare the same spoken words and subtitle starts near the beginning, middle and end. Shift the whole track only for a consistent offset across the cut. For a single late or lingering line, adjust just that cue and check its neighbors.",
  cover: {
    type: "decision-tree",
    title: "A timing check against the matching cut",
    question: "Are all the cues off by the same amount?",
    yes: {
      label: "Shift both ends",
      detail: "If every cue is 1.5 seconds late, move all starts and ends 1.5 seconds earlier."
    },
    no: {
      label: "Inspect the breaks",
      detail: "Adjust isolated cues individually. If the gap grows or jumps, compare cuts before shifting any group."
    }
  },
  lead: "The presenter says “Now” and a volunteer presses the button. The subtitle arrives after the lights have gone out. Changing the word won’t help anyone follow the cue.",
  chapters: [
    {
      label: "One offset",
      title: "Measure the delay in the same direction",
      body: [
        "Work on a copy. Subtract the time you hear each word from the time its cue appears. Suppose the first three checks give 11.5 minus 10, 61.5 minus 60 and 111.5 minus 110 seconds. Each result is positive 1.5 seconds, so the subtitles are late.",
        {
          intro: "Check several more places, especially around edits. If that difference holds, use",
          link: "https://aegisub.org/docs/latest/shift_times/",
          label: "Timing → Shift Times in Aegisub",
          outro: ". Set Time to 0:00:01.50, choose Backward, All rows and Start and End times. Before applying the shift, check that the first cue won’t move before zero. A cue from 11.5 to 13.5 seconds will now run from 10 to 12."
        }
      ]
    },
    {
      label: "One exception",
      title: "Keep a good start where it is",
      body: [
        "If only “Now” hangs on too long, select that row alone. Suppose it starts correctly at 10 seconds, ends at 13 and should clear at 12. In Shift Times choose Backward by 0:00:01.00, Selected rows and End times only. The new duration is two seconds.",
        "A growing delay needs more investigation. If the gaps are zero, one and two seconds, a single shift would spoil at least two checks. Compare playback speed and source versions. A sudden jump after a cut may affect just the later section.",
        "Save the corrected copy and load it with the intended video. Watch from the previous cue through the next one at normal speed. Confirm that each line stays readable and clears on time."
      ]
    }
  ],
  cta: [
    "Check the",
    "sign.",
    "A cue appears at 9.5 seconds for speech at 10. Which way should it move? Half a second forward."
  ],
  related: [
    "A283",
    "A284"
  ]
};
