import type { StorySource } from "./types";

export const timingTest: StorySource = {
  id: "A361",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Testing dictation",
  headline: ["How to time", "a dictated sentence"],
  summary: "To measure the wait after dictation, time the gap between releasing the key and the last change in the field. Count zero if the text is already final. Keep failed attempts separate. A server timer can stop before the first word reaches your document.",
  dataset: {
    title: "Median request time on one Mac",
    scope: "December 16, 2026. Five timed requests per local service after one warm-up each. Times end when the Mac client parses the reply. The paired readings above exclude desktop insertion.",
    rows: [
      { metric: "Parakeet TDT 0.6B v3 local CPU", percentile: "P50", milliseconds: 609 },
      { metric: "Whisper small Q5_1 local CPU", percentile: "P50", milliseconds: 3735 },
    ],
  },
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
        {
          quote: "Total time = final text time − key down time.\nWait after release = max(0, final text time − key release time).",
        },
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
        {
          label: "One timing record",
          template: "Tool and service —\nDevice, mic, field and network —\nPhrase and language —\nRun order and attempt number —\n\nUse push-to-talk in both tools. Mark all times in seconds on the same video timeline.\nKey down (start) —\nKey release —\nDid the whole phrase arrive? —\n\nIf the field stays empty or the phrase is incomplete, mark the run as failed and leave the next three lines blank.\nFinal text time (last change to the full phrase) —\nTotal time = final text time − key down time —\nWait after release = max(0, final text time − key release time) —",
        },
        "Count failed attempts alongside the timings. A blank field has no finish time. Giving that run a zero would make a tool that dropped the whole sentence look wonderfully fast.",
        "For a short comparison, alternate which tool goes first. Collect five complete attempts per tool and count any failures along the way. Sort each set of five waits. The third value is the median. If you have fewer than five successes, keep the individual observations and explain why you stopped.",
      ],
    },
    {
      label: "Local results",
      title: "How much of the wait can we measure from a recording?",
      body: [
        "On December 16, 2026, we sent the same 1.99-second recording of “Bring the green notebook to the reading room” through Sensay’s Mac transcription client code. We generated it with the synthetic Samantha voice at 165 words per minute and saved it as 16 kHz mono PCM. Both speech servers ran locally on an M3 Pro with macOS 26.6.2. The audio stayed on that computer.",
        {
          intro: "We used Parakeet TDT 0.6B v3 in the Sensay local service with NeMo 2.5.0 and",
          link: "https://huggingface.co/ggerganov/whisper.cpp",
          label: "whisper.cpp 1.9.2 with multilingual small Q5_1",
          outro: ". Both ran on CPU. We timed each call from the start of the client’s transcription function to the parsed reply. Each server got one warm-up, then five measured calls. We alternated which server went first.",
        },
        {
          template: "Pair,Parakeet ms,Whisper ms\nWarm-up,2679,3850\n1,609,3820\n2,605,4043\n3,592,3735\n4,636,3729\n5,613,3644",
          label: "Client request times in milliseconds",
        },
        "All ten measured requests returned the words in order. With the warm-ups excluded, the medians were 609 ms for this Parakeet setup and 3,735 ms for this Whisper setup. That gives us a reason to try Parakeet first in the reading room. It doesn’t tell us which app will finish first at the cursor.",
        "The recording already existed when we started the clock. We never pressed a recording key or pasted into a document in this test. For the delay you feel after letting go, use the video method above. A clipboard delay or a late rewrite can change the result.",
      ],
    },
    {
      label: "Server time",
      title: "The clock you can’t see from the desk",
      body: [
        {
          intro: "On",
          storyId: "A420",
          label: "our speech server dashboard",
          outro: ", the snapshot labeled M06 shows request percentiles. The screenshot doesn’t define the precise events that start and stop that timer.",
        },
        {
          figure: {
            type: "comparison",
            title: "Which clock answered your question?",
            criterion: "Boundary",
            options: [{ label: "M06 request" }, { label: "Your full take" }],
            rows: [
              { label: "Start", values: ["Server start event unspecified", "Key down in both tools"] },
              { label: "End", values: ["Server end event unspecified", "Full text settles in the field"] },
              { label: "Scope", values: ["Percentile across requests", "One observed attempt"] },
            ],
          },
        },
        "Subtracting a server percentile from your own stopwatch reading won’t tell you the network delay. You’d need matching events for that very attempt.",
        {
          intro: "If you’re stuck staring at the cursor, compare the waits after release. If “room” always arrives promptly as “broom,”",
          storyId: "A360",
          label: "time the editing",
          outro: ". Your stopwatch stopped before you fixed that word.",
        },
      ],
    },
  ],
  cta: ["Watch the", "last word.", "Release the key after “room.” Does anything in the sentence change after your finger lifts?"],
  related: ["A139", "A363"],
};
