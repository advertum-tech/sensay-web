import type { StorySource } from "./types";

export const story291: StorySource = {
  id: "A291",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Audio channels",
  headline: [
    "Mono or stereo for a transcript?",
    "Listen to the two sides first"
  ],
  summary: "Keep separate channels when they help distinguish speakers or recover words under an interruption. If both sides carry the same conversation, test a mono copy against the original. Keep the stereo source until you’ve checked the difficult passages.",
  cover: {
    type: "comparison",
    title: "A host and a guest at once",
    criterion: "Check",
    options: [
      {
        label: "Separate channels"
      },
      {
        label: "Mono copy"
      }
    ],
    rows: [
      {
        label: "At 04:10",
        values: [
          "Left has the host asking “How many?” Right has the guest saying “Eight.”",
          "Both voices sound together."
        ]
      },
      {
        label: "What to check",
        values: [
          "Can you hear the number when you isolate the guest?",
          "Can you still hear the number in the mix?"
        ]
      },
      {
        label: "Decision",
        values: [
          "Keep separate if isolation helps.",
          "Use the copy only if the words and attribution survive."
        ]
      }
    ]
  },
  lead: "Two waveforms can make a recording look more informative than it is. They might carry a different person on each side. They might carry two copies of the sound from a microphone in the middle of the table.",
  chapters: [
    {
      label: "The listening test",
      title: "Borrow ten seconds from the busiest part",
      body: [
        {
          intro: "Pick a place where the host interrupts the guest. Keep the original and work on a copy. In Audacity, use the audio track menu to",
          link: "https://manual.audacityteam.org/man/splitting_and_joining_stereo_tracks.html",
          label: "split the stereo track to mono",
          outro: " so you can solo each side separately. Label the tracks by the voices you actually hear."
        },
        "If the question dominates one track and the answer dominates the other, preserve both. You can hand a transcriber two synchronized files with the same starting point and a note identifying the voices. If both voices are present on both tracks, check whether one version is clearer."
      ]
    },
    {
      label: "The mix",
      title: "Take away the ability to solo",
      body: [
        {
          intro: "Go back to an untouched stereo copy. Audacity’s",
          link: "https://manual.audacityteam.org/man/tracks_menu_mix.html",
          label: "Mix Stereo Down to Mono",
          outro: " combines the two channels. Replay the same ten seconds at a comfortable level and try writing down the question and the number."
        },
        "The useful comparison is surprisingly small. Can you still hear “eight”? Can you tell who said it? If either answer changes, keep the separate sources for this transcript, even if the podcast will eventually go out as a single mix."
      ]
    },
    {
      label: "The handoff",
      title: "Name the files by what you heard",
      body: [
        "“Left” is enough while the editor is open. “Host, starts at episode zero” is more useful tomorrow. When each person has a separate recording, check the alignment near the end as well."
      ]
    }
  ],
  cta: [
    "Listen for",
    "the interruption.",
    "Mute the host on the split copy. If “eight” becomes clear only now, save that time beside the guest track for the transcript editor."
  ],
  related: [
    "A274",
    "A264"
  ]
};
