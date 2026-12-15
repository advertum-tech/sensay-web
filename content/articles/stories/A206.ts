import type { StorySource } from "./types";

export const story206: StorySource = {
  id: "A206",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Video narration",
  headline: [
    "Fit dictated narration",
    "to two adjacent shots"
  ],
  summary: "Mark the start and end of each shot. Dictate one line per action, then read both lines against playback at normal speed. If a line crosses a cut, shorten it and test again with your own voice.",
  cover: {
    type: "flowchart",
    title: "A five-second paper map repair",
    steps: [
      {
        label: "Mark the shots",
        detail: "From 0 to 2 seconds, align two halves. From 2 to 5 seconds, tape the back."
      },
      {
        label: "Draft two lines",
        detail: "“Line up the red road.” Then “Tape the pictures together on the back.”"
      },
      {
        label: "Time the reading",
        detail: "One synthetic reading took 1.27 and 2.18 seconds respectively. Replay your own take across the cut."
      }
    ]
  },
  lead: "The viewer sees a strip of tape go down. You’re still explaining how to match the two halves of the map. The first line alone fits inside five seconds, but it needs to end at second two.",
  chapters: [
    {
      label: "The cut",
      title: "Give each action its own line",
      body: [
        "Imagine a two-second close-up of a torn map followed by three seconds showing the repair from behind. In a note, type the cut times yourself. Dictate the first instruction under the first shot and stop before moving to the second.",
        "Our long draft was “Put the two halves of the picture together so the red lines form one long road.” The picture already shows both halves. Keep the distinguishing detail, the red road.",
        {
          label: "Cue sheet, edited by hand",
          template: "0–2 seconds — Match the halves\nLine up the red road.\n\n2–5 seconds — Show the reverse\nTape the pictures together on the back."
        }
      ]
    },
    {
      label: "The reading",
      title: "Measure where the first line ends",
      body: [
        {
          intro: "We generated one audio file per line with the macOS Samantha voice at a rate setting of 150 words per minute. We checked full file durations with",
          link: "https://ffmpeg.org/ffprobe.html",
          label: "ffprobe",
          outro: ", rounding to hundredths of a second. The long version took 4.42 seconds. Its replacement took 1.27. The tape line took 2.18."
        },
        "Those are synthetic readings, with no delay for a narrator watching the picture. Play your edit at normal speed. Start the first line as the map appears. Wait for the cut before starting the tape line. You want “road” before two seconds and “back” before five.",
        "If you run late on the second shot, try “Tape the back.” Check that the reverse side is obvious in the picture before cutting that much context."
      ]
    }
  ],
  cta: [
    "Watch just",
    "the cut.",
    "Play from a second before the cut to a second after it. Listen for any words about alignment spilling into the tape shot."
  ],
  related: [
    "A205",
    "A236"
  ]
};
