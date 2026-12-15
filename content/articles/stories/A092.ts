import type { StorySource } from "./types";

export const story092: StorySource = {
  id: "A092",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Windows privacy",
  headline: [
    "Why the Windows microphone icon",
    "stays on after dictation"
  ],
  summary: "The Windows taskbar icon indicates microphone use. A dictation tool may keep the input open between phrases, or another app may be listening. Check microphone activity and quit one candidate at a time. The icon alone can’t tell you what was saved or sent.",
  cover: {
    type: "anatomy",
    title: "What the icon can look like in three situations",
    labels: [
      "Microphone stream",
      "Ready setting",
      "Dictation take"
    ],
    examples: [
      {
        label: "During a sentence",
        parts: [
          "Open for speech",
          "Off in this example",
          "Recording while you hold the key"
        ]
      },
      {
        label: "After release",
        parts: [
          "Still open",
          "A timed interval is active",
          "Take finished, some audio may be buffered"
        ]
      },
      {
        label: "Another app",
        parts: [
          "Open for a call",
          "Dictation app has quit",
          "No dictation running"
        ]
      }
    ]
  },
  lead: "You finish a shopping list and put the keyboard aside. The microphone symbol stays put. Then you remember the video call you joined in a browser tab.",
  chapters: [
    {
      label: "Windows activity",
      title: "Who has the microphone?",
      body: [
        "On Windows 11 open Start → Settings → Privacy & security → Microphone. Look for current use and recent access where shown. Check the names and times. A recent entry alone might belong to an app you closed earlier.",
        {
          intro: "The desktop app list can be incomplete.",
          link: "https://support.microsoft.com/en-us/windows/privacy/windows-camera-microphone-and-privacy",
          label: "Microsoft’s privacy guide",
          outro: " explains the icon and the limits of app detection. Keep private conversations away from the mic while you investigate."
        }
      ]
    },
    {
      label: "Between phrases",
      title: "Read the timer",
      body: [
        "In Sensay for Windows 0.3.0, Keep microphone ready can leave the mic open after release. With the stream open, the next take can include up to half a second from before the keypress. Choose Off to close the stream between takes. Check your installed version if the option differs.",
        "Finish a harmless line with that setting off. If the icon persists, fully exit the dictation tool after saving your work. If the icon vanishes only on exit, check the tool’s own readiness setting and report a discrepancy if it was already off."
      ]
    },
    {
      label: "The call",
      title: "Close one source at a time",
      body: [
        "If the icon remains after exit, end the call when you’re ready and close its tab. If that clears the icon, the call was a likely remaining user. It may have shared the mic earlier. If it stays on, review the other active apps. Ask for help identifying unexplained access on a managed PC."
      ]
    }
  ],
  cta: [
    "Watch the",
    "last tab.",
    "At the end of your next call, check whether the icon goes away when you close the meeting tab with the dictation tool already shut down."
  ],
  related: [
    "A081",
    "A341"
  ]
};
