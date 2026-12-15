import type { StorySource } from "./types";

export const story129: StorySource = {
  id: "A129",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Audio interfaces",
  headline: [
    "Use a microphone on an audio interface",
    "for dictation"
  ],
  summary: "Match the physical socket to a recording channel, choose that input in software and check gain while speaking. Record and play back one sentence on the computer. Direct monitoring in headphones can work even when the app gets silence.",
  cover: {
    type: "flowchart",
    title: "From socket two to spoken text",
    steps: [
      {
        label: "Channel",
        detail: "Identify the mic socket and the channel it feeds."
      },
      {
        label: "Input",
        detail: "Choose the interface and that mono channel if available."
      },
      {
        label: "Gain",
        detail: "Speak at normal volume and check the input meter for clipping."
      },
      {
        label: "Recording",
        detail: "Play back the computer recording, then try the same words in dictation."
      }
    ]
  },
  lead: "The guitar lives on input one, so you put your voice mic on input two. Your headphones tell you both are working. Your computer plays the voice entirely in your right ear.",
  chapters: [
    {
      label: "Channel two",
      title: "Work backward from the recording",
      body: [
        "Check the channel map in your interface manual. Select the interface in a recorder that shows both channels. Where the app offers individual inputs, choose mono input two for the mic. If you only get a stereo pair, make a short test and watch the left and right meters.",
        {
          intro: "For example,",
          link: "https://support.focusrite.com/hc/en-gb/articles/207546185-I-can-only-record-on-the-left-with-Keynote-or-QuickTime",
          label: "Focusrite describes a stereo pairing",
          outro: " in which input one goes left and two goes right in Keynote or QuickTime on Mac. A voice on the right can be intact. A speech app reading only the first channel would miss it."
        }
      ]
    },
    {
      label: "The knob",
      title: "Adjust what reaches the computer",
      body: [
        {
          intro: "Speak “The solo starts after the chorus” at your normal level. Watch the mic input meter. Raise that channel’s gain gradually if the reading is faint. Reduce it if the interface signals clipping on louder words. Check your model’s indicators. On a",
          link: "https://userguides.focusrite.com/hc/en-gb/articles/23031369212306-2i2-hardware-features",
          label: "third-generation Scarlett 2i2",
          outro: ", a red gain ring signals clipping."
        },
        "Stop and play the computer recording with the live mic quiet. Turning up the headphone volume alone can make a weak recording sound loud in your ears."
      ]
    },
    {
      label: "Dictation",
      title: "Find a route the app accepts",
      body: [
        "Choose the interface in your dictation tool. If it offers channel selection, match the successful mono input. Otherwise check the interface software for a supported mono mix containing just your voice. If the app only accepts a channel you can’t route to, use a different verified input for now."
      ]
    }
  ],
  cta: [
    "Listen for",
    "the chorus.",
    "Play the saved take, then dictate the same sentence. Check that “after the chorus” survives both steps."
  ],
  related: [
    "A135",
    "A108"
  ]
};
