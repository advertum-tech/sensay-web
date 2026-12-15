import type { StorySource } from "./types";

export const story153: StorySource = {
  id: "A153",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "After sleep",
  headline: [
    "Restore dictation",
    "after your laptop wakes up"
  ],
  summary: "Save the draft and check for pending text. Test the mic, the connection your speech service needs and the recording shortcut separately. Use a disposable note until a new sentence works.",
  cover: {
    type: "flowchart",
    title: "From wake to a fresh sentence",
    steps: [
      {
        label: "Protect the draft",
        detail: "Save what’s there. Check for late text before repeating it."
      },
      {
        label: "Test input",
        detail: "Record a sample and listen. Reselect the microphone if needed."
      },
      {
        label: "Check the route",
        detail: "Reconnect to the required service or confirm that recognition runs on this computer."
      },
      {
        label: "Try the shortcut",
        detail: "In a spare note, watch for a new take and check the returned words."
      }
    ]
  },
  lead: "You closed the lid halfway through a recipe. The laptop remembers “Fold in the flour.” You remember saying something about the almonds. The cursor is blinking, but the keyboard shortcut seems to do nothing.",
  chapters: [
    {
      label: "The last ingredient",
      title: "Find the end of the draft",
      body: [
        {
          intro: "Save the document before closing or restarting anything. Look for the almonds in the last paragraph and in the dictation app’s history if it has one. Let any active request finish with the draft still in focus. If a timeout appears, check",
          storyId: "A143",
          label: "how to recover that request",
          outro: " before repeating it."
        }
      ]
    },
    {
      label: "Sound and service",
      title: "Check what came back",
      body: [
        "Use your system’s input test or a local recorder to say “Mixing bowl.” Play it back. If it’s silent, reconnect the headset or choose an available input and start a fresh test. Check the dictation app’s microphone choice too.",
        "Hosted recognition needs a network route. Check that you’ve rejoined the required network and look for a service error in the app. A working browser page only shows that particular page was reachable.",
        {
          intro: "In",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " on Mac and Linux, Local points to a speech server you supply. If it’s on this laptop, check that it resumed. If it’s at work, verify the approved connection to it. A fully on-device recognizer can skip the network test."
        }
      ]
    },
    {
      label: "The shortcut",
      title: "Watch the first press",
      body: [
        "In a disposable note try the recording shortcut with “Warm the oven.” If there’s no sign of a take, try the app’s record button if it has one. A successful button test points to the shortcut. If both fail, save pending work before reopening the dictation app.",
        "A new transcript and an empty note call for an insertion check. Once the oven line works, return to the recipe and add only what’s missing."
      ]
    }
  ],
  cta: [
    "Count the",
    "almonds.",
    "Search the recipe for “almonds” before restoring that step. Keep the oven test in its separate note."
  ],
  related: [
    "A093",
    "A134"
  ]
};
