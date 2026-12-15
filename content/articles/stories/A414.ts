import type { StorySource } from "./types";

export const story414: StorySource = {
  id: "A414",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Email on Mac",
  headline: [
    "Superwhisper vs. Wispr Flow",
    "for everyday email"
  ],
  summary: "Try Superwhisper for local Whisper dictation on a compatible Mac. Try Wispr Flow if you want automatic cleanup and can use online recognition. For email, time the whole reply through the last correction and check whether your weekly volume fits the plan.",
  cover: {
    type: "comparison",
    title: "One email, two clocks",
    criterion: "Check",
    options: [
      {
        label: "Superwhisper"
      },
      {
        label: "Wispr Flow"
      }
    ],
    rows: [
      {
        label: "Setup",
        values: [
          "Choose a local Whisper model. Record the mode.",
          "Record your cleanup setting. Connect to the internet."
        ]
      },
      {
        label: "Time",
        values: [
          "Start at activation. Stop at a sendable draft.",
          "Use the same start and finish in a new draft."
        ]
      },
      {
        label: "Corrections",
        values: [
          "Count fixes to Inez and the revised date.",
          "Use the same spelling and date checks."
        ]
      },
      {
        label: "Free use",
        values: [
          "Check that the model is included.",
          "Check the weekly allowance in your account."
        ]
      },
      {
        label: "Pro",
        values: [
          "Compare a paid local model with a free one.",
          "Check the benefit of unlimited words."
        ]
      }
    ]
  },
  lead: "Imagine a florist waiting to learn when to deliver flowers. A beautiful message with the original date still in it could put the arrangements in an empty room.",
  chapters: [
    {
      label: "The message",
      title: "Give both apps the same second thought",
      body: [
        {
          intro: "Use the same Mac, microphone and mail app throughout. Record macOS and both app versions from their About windows. Leave the address blank. First set Superwhisper to an included local model using its",
          link: "https://superwhisper.com/models",
          label: "model guide",
          outro: ". Use the recording shortcut shown in its settings and stop recording as configured."
        },
        {
          intro: "For",
          link: "https://docs.wisprflow.ai/articles/6409258247-starting-your-first-dictation",
          label: "Wispr Flow",
          outro: ", hold your push-to-talk shortcut through the end of the message and release. Keep a note of the cleanup level. Start from an empty draft for each take."
        },
        "Say “Hi Inez, deliver the freesias on June fifth, sorry, June sixth, before noon. Could you confirm?” The florist needs June 6 alone. Accept either “sixth” or “6” if it’s clear. Remove the abandoned date and correction if they survive."
      ]
    },
    {
      label: "The clock",
      title: "How long until you could send it?",
      body: [
        "Start the timer as you activate dictation. Mark when editable text appears. Stop when you’ve checked the message and corrected it by hand. Count a replacement, deletion or insertion as one edit each. If nothing arrives, record a failed take and repeat it separately.",
        "Suppose one run gives editable text after 12 seconds and takes another 9 to repair the name and remove June 5. That’s 21 seconds with two edits. A 15-second run with 3 seconds of review and no repairs wins in 18 seconds. These are sample calculations. Run both orders before drawing conclusions."
      ]
    },
    {
      label: "Free use",
      title: "Can you repeat it all week?",
      body: [
        {
          intro: "On December 15, 2026,",
          link: "https://superwhisper.com/students",
          label: "Superwhisper’s free plan",
          outro: " included unlimited use of its free Whisper models. Paid models and AI features can change the comparison."
        },
        {
          intro: "",
          link: "https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment",
          label: "Flow Free has a weekly word limit",
          outro: ". Check the allowance on your account before budgeting. At 15 replies of 35 words each on five days, allow about 2,625 words. If you reach a slowdown, time a reply at that speed. If you hit the hard stop, record how many replies are left."
        },
        {
          intro: "Superwhisper Pro adds models. Try a paid local model such as Whisper Ultra V3 against a free one such as Fast if both run on your Mac.",
          link: "https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included",
          label: "Flow Pro",
          outro: " removes the weekly dictation limit. Repeat the florist test with each Pro setup during a trial if available."
        },
        "Compare each upgrade with your fastest workable free setup. Three seconds saved on 75 replies buys back 3 minutes and 45 seconds a week. Check the prices in your accounts. Pay for the better spelling if it saves enough editing, or the extra words if you regularly run out. If neither changes your week, keep the free setup."
      ]
    }
  ],
  cta: [
    "Read it as",
    "the florist.",
    "Underline the single delivery date in each draft. Discard any result that still leaves a choice of two dates."
  ],
  related: [
    "A374",
    "A238"
  ]
};
