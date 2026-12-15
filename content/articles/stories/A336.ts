import type { StorySource } from "./types";

export const story336: StorySource = {
  id: "A336",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Quiet spaces",
  headline: [
    "Keep a draft moving",
    "when you can’t speak"
  ],
  summary: "Stop voice input and continue in the same document. Type the parts you can, or mark the exact point where you want to resume speaking. If silent input is difficult, a short reminder in the draft can be enough.",
  cover: {
    type: "decision-tree",
    title: "Before you start a sentence",
    question: "Can you speak here without disturbing anyone or exposing private details?",
    yes: {
      label: "Check the room",
      detail: "Use speech only where recording is allowed and the people nearby are comfortable with it."
    },
    no: {
      label: "Keep a place",
      detail: "Use silent input or leave a specific cue for the next private moment."
    }
  },
  lead: "The library reading room has just the book you need for a walking guide. It also has a sign asking everyone to work in silence. The draft on your laptop ends halfway down a street.",
  chapters: [
    {
      label: "In the library",
      title: "Leave the microphone alone",
      body: [
        "Stop any active dictation and wait for pending text. Save your draft. If your app keeps the input open, check its readiness setting or quit it when work is safe. A whisper may still carry to the next reader.",
        "Suppose the last complete line says “From the station, follow Mill Street.” You have a map and a usable keyboard. Add the street name you came to verify, the map reference and a short cue in square brackets. If you use an on-screen keyboard or another silent input method, a few words can serve the same purpose.",
        {
          label: "Working draft with a private cue",
          template: "From the station, follow Mill Street.\n[Resume at the bronze clock. Explain the turn onto Pine Lane. Check map 4.]"
        },
        "If entering even a cue is difficult, leave the document saved at the last complete sentence and return to it later. The end of that sentence is a place you can find again."
      ]
    },
    {
      label: "Somewhere private",
      title: "Pick up at the clock",
      body: [
        {
          intro: "Verify the turn on your map. In this example map 4 shows a left turn at the bronze clock. Put the cursor on a separate line below the cue. In",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, speak the next sentence and release. Use only a permitted service for your material."
        },
        "Check “At the bronze clock, turn left onto Pine Lane.” Once the directions match your source, remove the bracketed cue by hand. Keep the map reference separately if you need it for editing."
      ]
    }
  ],
  cta: [
    "Search for",
    "the brackets.",
    "Find “[Resume” in your working copy before sharing. Leave the marker in place if you still need to verify the turn."
  ],
  related: [
    "A092",
    "A174"
  ]
};
