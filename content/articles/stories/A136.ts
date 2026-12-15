import type { StorySource } from "./types";

export const story136: StorySource = {
  id: "A136",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Music at work",
  headline: [
    "Keep song lyrics out of",
    "your dictated draft"
  ],
  summary: "Pause the music for important takes. To keep listening, compare a vocal and an instrumental passage at the same playback level, then try headphones with the same microphone. If lyrics remain, inspect the recording source.",
  cover: {
    type: "decision-tree",
    title: "The same vocal passage through headphones",
    question: "Do the unwanted words disappear?",
    yes: {
      label: "Keep the mic fixed",
      detail: "Try a second chorus to confirm the listening setup works."
    },
    no: {
      label: "Check the input",
      detail: "Listen for playback in a mic test and look for a monitor or mixed source."
    }
  },
  lead: "Your gardening notes contain “see you tomorrow” between “water the mint” and “trim the sage.” That sounds suspiciously like the chorus you’ve had on repeat all morning.",
  chapters: [
    {
      label: "The song",
      title: "Give the singer a gap",
      body: [
        "Use music you’re allowed to play and a disposable draft. With music paused, say “Water the mint,” leave a short gap, then say “Trim the sage.” Check that the gap contains no extra words.",
        "If available, choose vocal and instrumental versions of the same passage. Use the same speakers and volume setting. Try to match perceived loudness too, since different mixes can have different levels. Repeat the two gardening instructions over each, leaving the same gap where the singer comes in.",
        "If only the vocal version adds words, try the instrumental mix for writing. If both versions cause trouble, even a track without a singer may be getting in the way. Repeat once in silence to check the baseline."
      ]
    },
    {
      label: "The headphones",
      title: "Change where you hear the song",
      body: [
        "Play the vocal passage through headphones at a comfortable level. Verify the input in the dictation app again, since a headset can introduce a different microphone. Repeat the mint and sage test.",
        {
          intro: "If the extra line disappears, try another chorus before settling on headphones. If it stays, record a brief local mic test during playback without speaking. Can you hear the track? A direct",
          storyId: "A130",
          label: "playback capture route",
          outro: " can carry music even when the speakers are quiet."
        },
        "If the same extra words appear in silence, check the original recording and recognition result where available. The singer may deserve an apology."
      ]
    }
  ],
  cta: [
    "Read the",
    "gardening list.",
    "Between mint and sage, check for words on three drafts labeled “quiet,” “vocal” and “instrumental.” Keep only the instructions you spoke."
  ],
  related: [
    "A121",
    "A150"
  ]
};
