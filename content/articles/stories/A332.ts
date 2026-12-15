import type { StorySource } from "./types";

export const story332: StorySource = {
  id: "A332",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Family support",
  headline: [
    "Help someone set up dictation",
    "over the phone"
  ],
  summary: "On a Windows 11 PC with internet access and a working microphone, talk your relative through Win + H in a blank note. Get their agreement to online recognition first. Let them describe the result without sending you their recording or sharing their screen.",
  cover: {
    type: "flowchart",
    title: "A Windows 11 call",
    steps: [
      {
        label: "Ask first",
        detail: "Explain online recognition and agree on a harmless phrase."
      },
      {
        label: "Guide one step at a time",
        detail: "In a blank Notepad document, click and press Win + H."
      },
      {
        label: "Go quiet",
        detail: "They wait for Listening, say “Tulips need water” and click the microphone to stop."
      },
      {
        label: "Ask what appeared",
        detail: "They read back the test line and try again without prompts."
      }
    ]
  },
  lead: "Imagine a parent saying, “I clicked the microphone and you disappeared.” They’ve muted the call. For this lesson it helps to keep the conversation on a separate phone and do the typing on the PC.",
  chapters: [
    {
      label: "Permission",
      title: "Agree on what you’ll hear",
      body: [
        {
          intro: "Ask whether they’d like help and explain that",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing uses online speech recognition",
          outro: ". If they prefer to keep speech off the service, stop before activation. You can still practice placing the cursor."
        },
        "With their agreement, ask them to open a new Notepad document. Use an installed input language matching the test phrase. For English, try “Tulips need water.” They should click in the blank area and press the Windows key and H together."
      ]
    },
    {
      label: "Readback",
      title: "Listen for the word “Listening”",
      body: [
        "Ask them to wait for Listening. Stay silent as they say the test phrase and click the microphone on the PC’s voice typing panel to stop. Have them read just the resulting line back over the phone. They keep control of any permission prompt.",
        {
          intro: "If the panel never opens, confirm they’re pressing the keys on the PC with the cursor in the document. Check the internet connection. If it listens but nothing appears, have them try",
          link: "https://support.microsoft.com/en-us/windows/hardware/drivers/how-to-set-up-and-test-microphones-in-windows",
          label: "Microsoft’s microphone test",
          outro: " in Settings → System → Sound → Input. They can play the sample privately and report whether it’s audible."
        },
        "A clear sample confirms that input works there. For continued trouble, check the language and microphone access on the PC. A working phone tells you very little about a laptop microphone."
      ]
    }
  ],
  cta: [
    "Let them",
    "lead the call.",
    "Ask for a second line about a different flower. Wait until they’ve stopped dictation before asking what appeared."
  ],
  related: [
    "A331",
    "A042"
  ]
};
