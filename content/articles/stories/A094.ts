import type { StorySource } from "./types";

export const story094: StorySource = {
  id: "A094",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Working across apps",
  headline: [
    "Windows dictation",
    "across three apps"
  ],
  summary: "On Windows 11, try Win + H for built-in online voice typing or Sensay on x64 for a held shortcut. Compare both in a mail draft, a form and Notepad. Count wrong-window insertions separately from words that need fixing.",
  cover: {
    type: "comparison",
    title: "Three separate destinations",
    criterion: "Check",
    options: [
      {
        label: "Windows 11 voice typing"
      },
      {
        label: "Sensay for Windows x64"
      }
    ],
    rows: [
      {
        label: "Mail draft",
        values: [
          "Win + H. Speak, stop and wait.",
          "Hold, speak, release and wait."
        ]
      },
      {
        label: "Form",
        values: [
          "Click. Win + H. Speak, stop and wait.",
          "Click. Hold, speak, release and wait."
        ]
      },
      {
        label: "Editor",
        values: [
          "Win + H. Speak, stop and wait. Check mail.",
          "Hold, speak, release and wait. Check mail."
        ]
      }
    ]
  },
  lead: "You’re arranging a pickup. The customer needs to know when to be home, the driver needs a gate description, and your own checklist needs the job number. Mixing up those fields creates a very informative email.",
  chapters: [
    {
      label: "Three windows",
      title: "Set up a harmless rehearsal",
      body: [
        "Open an unaddressed email, a disposable multiline field in a form you control, and Notepad. Avoid a live customer record. In each window type a short label followed by a space. Leave all three open.",
        {
          intro: "Click after the first label and use",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Win + H",
          outro: ". Say “Please be home between two and four.” Click the mic to stop and wait for the words. Switch to the form, click after its label and press Win + H again. Say “Use the green gate.” Stop and wait for insertion. In Notepad click after the last label, press Win + H, say “Job forty-six,” stop and wait. Recheck the mail draft."
        }
      ]
    },
    {
      label: "The second run",
      title: "Separate the gesture from the result",
      body: [
        {
          intro: "Clear only the test entries. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay for Windows",
          outro: ", hold your recording shortcut in each field, speak, release and wait for insertion. Hosted recognition needs internet access. Check that the first entry still exists after the final switch. Keep the form unsubmitted."
        },
        "Count one shortcut or click per activation, one per explicit stop and one per corrective action. Count a continuous hold and release as one gesture. Count focus clicks and window switches in both runs. A missed field stays a failure until you recover it.",
        "Repeat the three windows three times with each method on one Windows 11 x64 PC. Alternate which tool goes first. Keep the same microphone, language, network, versions and focus order. Check that the two earlier entries are unchanged before you start the next round.",
        {
          label: "One sheet for each tool",
          template: "Windows 11 build / tool version —\nMicrophone / language —\nMail app / browser / Notepad versions —\n\nRecord direct hits out of 3, wrong window, manual pastes and corrections for each field.\n\nMail draft —\nPractice form —\nNotepad —\n\nMark any field you didn’t run as untested.",
        }
      ]
    },
    {
      label: "The trade",
      title: "What an extra click buys",
      body: [
        "A direct hit means the words arrived in the intended field without a manual paste. A spelling repair still counts as a correction. If the gate instructions land in the email, mark the form as a miss and count one wrong-window event. We haven’t measured these desktop outcomes on a Windows PC.",
        {
          intro: "For a separate check of the script, we sent Samantha’s synthetic readings on a Mac to the",
          storyId: "A361",
          label: "two local recognizers",
          outro: ". Both rendered the time as “between 2 and 4” and the job number as “Job 46”. Accept either number style if the field allows it. We tested the words independently of the Windows handoff.",
        },
        "Suppose you save three stop clicks but have to find and paste a missing sentence twice. If each recovery takes two actions, you’ve spent one more action overall. If a form rejects both methods, try a separate note and paste only after checking the field.",
        {
          intro: "For a comparison with another hold shortcut, see",
          storyId: "A040",
          label: "Windows voice typing and Wispr Flow"
        }
      ]
    }
  ],
  cta: [
    "Go back",
    "to the reply.",
    "Read just the email. It should contain a time window and no directions for the driver."
  ],
  related: [
    "A377",
    "A333"
  ]
};
