import type { StorySource } from "./types";

export const timingTest: StorySource = {
  id: "A361",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Testing dictation",
  headline: ["How to time", "a dictated sentence"],
  summary: "For both tools, start the clock when you press the key and stop at the last change to the full sentence. If the words settle before you release the key, your wait after release is zero.",
  cover: {
    type: "flowchart", title: "One possible path when an app sends audio after release",
    steps: [
      { icon: "voice", label: "Record", detail: "Mark key down and key release." },
      { icon: "key", label: "Send", detail: "The recording goes to a service." },
      { icon: "text", label: "Return", detail: "The app receives a transcript." },
      { icon: "field", label: "Insert", detail: "Mark when the full text settles." },
    ],
  },
  lead: "Two people can watch the same cursor, start their stopwatches at different moments and have an entirely reasonable argument about how fast it was.",
  chapters: [
    {
      label: "Start and stop",
      title: "Pick the frame that counts",
      body: [
        "Set both tools to push-to-talk. Open a blank note and film your hand on the key and the text field in the same shot. Keep private windows out of view. Leave the camera running for a few seconds after the sentence appears so you can catch a late correction.",
        "On playback, mark the key press, the key release and the last change to the complete sentence. Start both runs at key down. If one app lights up its microphone a fraction of a second later, that delay counts.",
        { quote: "Total time = final text time − key down time.\nWait after release = max(0, final text time − key release time)." },
        "Say you press at 0 seconds, release at 4 and see the last word settle at 5. The sentence took five seconds and you spent one of them waiting.",
        "Now try a tool that shows words as you speak. Suppose the last change came at 3.9 seconds and you held the key until 4. Keep 3.9 as the finish time. The wait is zero, just as it would be if the text settled exactly at release.",
      ],
    },
    {
      label: "Same conditions",
      title: "Give both tools the same errand",
      body: [
        "Say “Bring the green notebook to the reading room.” Use the same computer, input field, microphone, language and network. Keep a similar speaking pace. Note the service and mode in use. Try the tools in both orders and keep the first run visible in your notes.",
        "Repeat with a longer passage if that’s what you usually dictate. Keep those results separate. In a long take, simply saying the words can account for much of the total.",
        { label: "One timing record", template: "Tool and service —\nDevice, mic, field and network —\nPhrase and language —\nRun order and attempt number —\n\nUse push-to-talk in both tools. Mark all times in seconds on the same video timeline.\nKey down (start) —\nKey release —\nDid the whole phrase arrive? —\n\nIf the field stays empty or the phrase is incomplete, mark the run as failed and leave the next three lines blank.\nFinal text time (last change to the full phrase) —\nTotal time = final text time − key down time —\nWait after release = max(0, final text time − key release time) —" },
        "Count failed attempts alongside the timings. A blank field has no finish time. Giving that run a zero would make a tool that dropped the whole sentence look wonderfully fast.",
      ],
    },
    {
      label: "Server time",
      title: "The clock you can’t see from the desk",
      body: [
        { intro: "On", storyId: "A420", label: "our speech server dashboard", outro: ", the snapshot labeled M06 shows request percentiles. The screenshot doesn’t define the precise events that start and stop that timer." },
        { figure: {
          type: "comparison", title: "Which clock answered your question?",
          criterion: "Boundary", options: [{ label: "M06 request" }, { label: "Your full take" }],
          rows: [
            { label: "Start", values: ["Server start event unspecified", "Key down in both tools"] },
            { label: "End", values: ["Server end event unspecified", "Full text settles in the field"] },
            { label: "Scope", values: ["Percentile across requests", "One observed attempt"] },
          ],
        } },
        "Subtracting a server percentile from your own stopwatch reading won’t tell you the network delay. You’d need matching events for that very attempt.",
        { intro: "If you’re stuck staring at the cursor, compare the waits after release. If “room” always arrives promptly as “broom,”", storyId: "A360", label: "time the editing", outro: ". Your stopwatch stopped before you fixed that word." },
      ],
    },
  ],
  cta: ["Watch the", "last word.", "Release the key after “room.” Does anything in the sentence change after your finger lifts?"],
  related: ["A139", "A363"],
};
