import type { StorySource } from "./types";

export const story319: StorySource = {
  id: "A319",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Hands-free writing",
  headline: [
    "Type without holding",
    "a recording key"
  ],
  summary: "On Windows 11, try Voice Access if you need to start, correct and stop by voice after setup. Win + H can listen without a held key, but starting it takes a shortcut or a click. A toggle still needs a separate action to stop.",
  cover: {
    type: "comparison",
    title: "How much work falls to your hands?",
    criterion: "Check",
    options: [
      {
        label: "Voice Access, listening or asleep"
      },
      {
        label: "Keyboard shortcuts"
      }
    ],
    rows: [
      {
        label: "Start",
        values: [
          "Wake the listening service by voice if asleep.",
          "Press Win + H once. Other apps may use a toggle or a held key."
        ]
      },
      {
        label: "Correct",
        values: [
          "Select a word by voice and speak its replacement.",
          "For a manual Win + H edit, stop and replace “inside” with “outside”."
        ]
      },
      {
        label: "Stop",
        values: [
          "Say “Voice access sleep” or close Voice Access.",
          "Say “Stop listening” for Win + H. Tap again for a toggle or release a held key."
        ]
      }
    ]
  },
  lead: "Your hand is off the keyboard through a whole paragraph. Then one wrong word sends you back to the mouse. If corrections happen often, the activation shortcut may be the least important part of the choice.",
  chapters: [
    {
      label: "A voice route",
      title: "Include the correction",
      body: [
        {
          intro: "For Windows 11 version 22H2 or later, use Settings → Accessibility → Speech to turn on",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/set-up-voice-access",
          label: "Voice Access",
          outro: ". Allow time online for the initial language download. This example uses English (US), a configured microphone and a practice document already open in Notepad. Getting set up can require help or manual input."
        },
        "With the microphone asleep, say “Voice access wake up”. In Default mode say “The label goes inside”. Pause, say “Select inside” and check the highlight. Say “outside”. If selection fails, stop and inspect the mode before trying again.",
        {
          intro: "Say “Voice access sleep” to pause. Wake it and say “Turn off voice access” to exit. The",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/voice-access-command-list",
          label: "Voice Access command list",
          outro: " distinguishes sleep, mic off and closing the service. A switched-off microphone needs another way to turn it on."
        }
      ]
    },
    {
      label: "A tap or a hold",
      title: "Count through the last edit",
      body: [
        {
          intro: "With Voice Access closed, try",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Win + H",
          outro: " in a focused text box while online. Wait for Listening, dictate the label sentence and say “Stop listening”. Select “inside” with the mouse and type “outside”. Record every reach for a key or the pointer."
        },
        {
          intro: "For an app with a toggle, include both taps. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay’s standard shortcut",
          outro: ", hold while speaking and release for insertion. That gesture requires sustained pressure. Don’t count a successful insertion as evidence of spoken editing."
        }
      ]
    }
  ],
  cta: [
    "Move the",
    "label outside.",
    "Try the entire change from “inside” to “outside” and stop. Which step still makes you reach for a control?"
  ],
  related: [
    "A321",
    "A083"
  ]
};
