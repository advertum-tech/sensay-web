import type { StorySource } from "./types";

export const story132: StorySource = {
  id: "A132",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Webcam audio",
  headline: [
    "Dictate through the mic",
    "on your webcam"
  ],
  summary: "Select the webcam as an audio input in your system and dictation tool, then compare recordings made near each device. Choosing a camera for video leaves the voice source to verify separately.",
  cover: {
    type: "comparison",
    title: "Two mics at one desk",
    criterion: "Check",
    options: [
      {
        label: "Laptop microphone"
      },
      {
        label: "Webcam microphone"
      }
    ],
    rows: [
      {
        label: "Where to speak",
        values: [
          "Near the open laptop off to the side",
          "Near the camera above the main display"
        ]
      },
      {
        label: "At your seat",
        values: [
          "Listen as you turn away from the laptop",
          "Listen at normal reading distance from the monitor"
        ]
      },
      {
        label: "How to verify",
        values: [
          "Check the laptop input name and sample",
          "Check the camera input name and sample"
        ]
      }
    ]
  },
  lead: "The laptop sits to your left. The webcam looks straight at you from above a wide monitor. Every time you turn to read a line on the laptop, your recorded voice suddenly gets clearer.",
  chapters: [
    {
      label: "The device list",
      title: "Find the camera twice",
      body: [
        "In Windows 11, open Settings → System → Sound → Input. Look for an input matching your webcam model. If the device has a generic USB name, compare the list with the camera disconnected and reconnected between tests. A camera with no microphone may never appear here.",
        {
          intro: "Choose the identified input and open its properties. Under Input settings, select Start test. Say “Left screen” facing the laptop and “Center screen” facing the webcam, moving closer to each as you go. Select Stop test and Play.",
          link: "https://support.microsoft.com/en-us/windows/hardware/drivers/how-to-set-up-and-test-microphones-in-windows",
          label: "Microsoft’s recording test",
          outro: " lets you hear the difference."
        }
      ]
    },
    {
      label: "The chair",
      title: "Give both mics the same sentence",
      body: [
        "Switch to the laptop input and repeat the two positions. A reversal in which phrase sounds clearer supports your identification. Automatic level adjustments may make both sound alike. In that case rely on the device list and, if available, the webcam mic’s hardware mute to check the source.",
        "Sit where you actually write. Record “Place the photograph above the headline” once on each input from that chair. If the webcam is too far away for clear words, try a lower mounting position or use the laptop input while keeping the camera for video.",
        "Set your voice tool to the winning device or the matching system default. Repeat the photograph sentence in a draft. If the app names a different mic, change it there before judging the result."
      ]
    }
  ],
  cta: [
    "Turn to the",
    "other screen.",
    "With the webcam selected, dictate one line while reading from the laptop. Check whether you can keep both your normal posture and the last word."
  ],
  related: [
    "A134",
    "A127"
  ]
};
