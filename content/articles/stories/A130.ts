import type { StorySource } from "./types";

export const story130: StorySource = {
  id: "A130",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Computer playback",
  headline: [
    "Why dictation picks up",
    "what your computer plays"
  ],
  summary: "Listen to a recording made while the speakers are silent but playback continues. If the program audio remains, check for a monitor, loopback or mixed input. If it disappears, sound reaching the mic through the room is a likely cause.",
  cover: {
    type: "decision-tree",
    title: "A video keeps playing with the speakers silent",
    question: "Can you still hear the video in a fresh recording?",
    yes: {
      label: "Inspect the route",
      detail: "Look for a monitor or mixed input. Select a physical mic and repeat."
    },
    no: {
      label: "Check for leakage",
      detail: "Try headphones with the same mic. Check whether the playback route also changed."
    }
  },
  lead: "You pause a tutorial to write “Pull the thread through the loop.” The draft already contains the instructor’s next instruction. You never said anything about scissors.",
  chapters: [
    {
      label: "A control clip",
      title: "Let the computer speak first",
      body: [
        "Use a harmless clip of your own voice saying “Pick up the scissors.” Play it through the speakers at a comfortable level. In a separate recorder set to the same named input as dictation, capture the clip while you stay silent. Then say “Thread the needle” yourself. Listen for both voices.",
        "Repeat with playback still running and the speakers physically quiet. If possible turn down the external speakers themselves while keeping computer volume and routing unchanged. If you use headphones instead, note any change to the playback device or selected mic. Changing the output can change a digital capture route too."
      ]
    },
    {
      label: "The difference",
      title: "Separate two ways of hearing scissors",
      body: [
        {
          intro: "If the second recording still includes the clip, inspect the input for names such as Monitor of, Loopback or Stereo Mix. A virtual mixer may combine that signal with your mic.",
          link: "https://learn.microsoft.com/en-gb/windows/win32/coreaudio/loopback-recording",
          label: "Windows loopback recording",
          outro: " is one example of a program receiving playback directly."
        },
        "Select the physical microphone in the recorder and speech tool. Start a fresh take. If the clip only returns when you turn the speakers up, try headphones or move the mic closer to you and farther from the speakers.",
        "If the recorder never captured the clip but the dictation still includes it, revisit the app’s actual input. An independent recording only tests the route you selected there."
      ]
    }
  ],
  cta: [
    "Keep the",
    "needle.",
    "Run the clip once more while dictating “Thread the needle.” The test draft should contain your instruction without the scissors."
  ],
  related: [
    "A136",
    "A129"
  ]
};
