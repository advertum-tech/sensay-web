import type { StorySource } from "./types";

export const story042: StorySource = {
  id: "A042",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Windows 11 troubleshooting",
  headline: [
    "Windows voice typing",
    "isn’t working"
  ],
  summary: "Click in an editable Notepad document and press Win + H. If the panel doesn’t open, check the shortcut and field. If it opens but gives you no words, follow the error message, test the microphone, check the internet connection and confirm your input language.",
  cover: {
    type: "decision-tree",
    title: "Start with a fresh Notepad file in Windows 11",
    question: "Does Win + H open the voice typing panel?",
    yes: {
      label: "Yes",
      detail: "Read the panel message. Check the microphone, connection and language before trying again."
    },
    no: {
      label: "No",
      detail: "Confirm you can type in the field. Check the keys or try the touch keyboard microphone if available."
    }
  },
  lead: "You’re halfway through a supplier request when the next sentence fails to appear. Save what you already have. A blank practice file is a better place to diagnose this than a form with a live Submit button.",
  chapters: [
    {
      label: "No panel",
      title: "Separate the keys from the field",
      body: [
        "In Notepad type “Stock” and press Enter. Press the Windows logo key and H together. Release both. If the panel doesn’t open, check that H types and the Windows key opens Start when pressed separately. Close Start before testing again.",
        "If the touch keyboard offers a microphone, try it with the cursor in the note. If that starts voice typing, investigate the hardware shortcut. If neither route works on a managed PC, report the exact behavior to IT."
      ]
    },
    {
      label: "Panel open",
      title: "Read the message before changing settings",
      body: [
        {
          intro: "For an access warning, open Settings → Privacy & security → Microphone. Check whether microphone access is allowed. For an unsupported language, use Win + Space to choose a supported installed input language. For this test use English. See",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-typing-isn-t-working-in-windows",
          label: "Microsoft’s troubleshooting guide"
        },
        {
          figure: {
            type: "flowchart",
            title: "An English test with the panel open",
            steps: [
              {
                label: "Input",
                detail: "Check the selected microphone under System → Sound → Input. Record a short Windows test and play it back."
              },
              {
                label: "Connection",
                detail: "Check internet access and Settings → Privacy & security → Speech → Online speech recognition. If locked off, ask IT before retrying."
              },
              {
                label: "Retry",
                detail: "In Notepad wait for Listening, say the test phrase and click the panel microphone to stop."
              }
            ]
          }
        },
        "If the recording is silent, check mute and the selected device. A good recording confirms that input path only. Windows voice typing still needs internet access and an available service.",
        {
          intro: "Check",
          link: "https://support.microsoft.com/en-us/windows/privacy/speech-voice-activation-inking-typing-and-privacy",
          label: "Online speech recognition",
          outro: " under Settings → Privacy & security → Speech. Enable it only if allowed. If it’s locked off, ask your administrator before retrying."
        }
      ]
    },
    {
      label: "The retry",
      title: "Make the new line unmistakable",
      body: [
        "Click below Stock. Start Win + H, wait for Listening and say “Order the narrow rolls.” Click the panel mic to stop. If you get the words, change “narrow” to “wide” by hand. Try a fresh line in the original field only after checking for a delayed result."
      ]
    }
  ],
  cta: [
    "Keep one",
    "order.",
    "Check the existing supplier request before transferring any text. Include the intended width once and leave the form unsent while you review it."
  ],
  related: [
    "A080",
    "A006"
  ]
};
