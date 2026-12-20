import type { StorySource } from "./types";

export const story042: StorySource = {
  id: "A042",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-20T17:12:39Z",
  topic: "Windows 10 and 11 troubleshooting",
  headline: [
    "Windows voice typing",
    "isn’t working"
  ],
  summary: "Click in a blank Notepad file and press Win + H. If no panel opens, check the keys, the field and your Windows version. If the panel opens but no words appear, read its message, then check the microphone, online speech recognition and the input language. Windows 10 and Windows 11 keep those settings under different names.",
  cover: {
    type: "decision-tree",
    title: "Start with a blank Notepad file on Windows 10 or 11",
    question: "Does Win + H open the voice typing panel?",
    yes: {
      label: "Panel, no words",
      detail: "Read the panel message. Then check the microphone, online speech recognition and the input language for your Windows version."
    },
    no: {
      label: "No panel",
      detail: "Check that you can type in the note and that H and the Windows key work. Then check your version under Settings → System → About and turn on Online speech recognition."
    }
  },
  lead: "You’re halfway through a supplier request when the next sentence fails to appear. Save what you already have. A blank practice file is a better place to diagnose this than a form with a live Submit button. One test in Notepad tells you which of two problems you have.",
  chapters: [
    {
      label: "Your version",
      title: "Check whether you’re on Windows 10 or 11",
      body: [
        {
          intro: "Right-click Start, choose Settings, select System and pick About. Under Windows specifications, read the edition and version. Microsoft describes this in",
          link: "https://support.microsoft.com/en-us/windows/which-version-of-windows-operating-system-am-i-running-628bec99-476a-2c13-5296-9dd081cdd808",
          label: "Find information about your Windows device",
          outro: ". Note the result. The settings in the next chapters have different names on each version."
        },
        "On Windows 11, privacy settings live under Settings → Privacy & security. On Windows 10, the same group is called Settings → Privacy. If a help page names a menu you can’t find, check which version it describes before you look for a missing feature.",
        {
          intro: "Microsoft’s voice typing help covers both versions. Its",
          link: "https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f",
          label: "Windows 10 section",
          outro: " calls the feature dictation. Both versions start it with Win + H in a text field, and both need an internet connection. Microsoft’s pages also state that support for Windows 10 ended on October 14, 2025. Checked December 20, 2026."
        },
        { intro: "On Windows 10, follow the", storyId: "A007", label: "Windows 10 dictation setup", outro: " for the full path through Privacy → Speech, the microphone test and the input language." },
        { intro: "On Windows 11, use the", storyId: "A080", label: "Windows 11 microphone access guide", outro: " when the problem points to permissions." }
      ]
    },
    {
      label: "No panel",
      title: "If Win + H opens nothing",
      body: [
        "Open Notepad, type “Stock” and press Enter. Leave the cursor on the new line. Press the Windows logo key and H together, then release both.",
        "Suppose nothing appears. First check the field. Type a letter in the note. If it doesn’t appear, the cursor isn’t in an editable field. Click in the note and try again.",
        "Next check the keys one at a time. Press H alone and look for the letter. Press the Windows key alone and look for Start. Close Start before you test again. If one of the keys fails, test another keyboard if you have one.",
        "If both keys work and the panel still doesn’t open, check Online speech recognition, because voice typing uses it. On Windows 11, open Settings → Privacy & security → Speech. On Windows 10, open Settings → Privacy → Speech. Turn the switch on if it’s off and you’re allowed to, restart the PC and repeat the Notepad test.",
        "On a work PC, the administrator may control speech features. Report the exact behavior to IT: “Win + H in Notepad opens nothing on Windows 10, Online speech recognition is on” is more useful than “dictation is broken.” If the panel opens with a message instead, include the message text and your edition."
      ]
    },
    {
      label: "Panel, no words",
      title: "If the panel opens but no text arrives",
      body: [
        {
          intro: "Read the message on the panel before changing settings. Microsoft lists the common messages and fixes in",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-typing-isn-t-working-in-windows",
          label: "Voice typing isn’t working in Windows",
          outro: ". That page is written for Windows 11."
        },
        "If the message says voice typing needs access to your microphone, open the microphone settings for your version. On Windows 11, choose Start → Settings → Privacy & security → Microphone and make sure Microphone access is on. On Windows 10, choose Start → Settings → Privacy and select Microphone in the left pane. Make sure access for this device is on and that apps are allowed to use the microphone.",
        "If the message says voice typing isn’t available in the current language, press Win + Space and pick an installed language that voice typing supports. For this test, use English.",
        {
          figure: {
            type: "flowchart",
            title: "No words after the panel opens: check in this order",
            steps: [
              {
                label: "Access",
                detail: "If the panel asks for the microphone: Windows 11, Privacy & security → Microphone. Windows 10, Privacy → Microphone. Turn access on."
              },
              {
                label: "Input",
                detail: "Under System → Sound → Input, choose the microphone you speak into and check its input level."
              },
              {
                label: "Online speech",
                detail: "Windows 11: Privacy & security → Speech. Windows 10: Privacy → Speech. Turn on Online speech recognition if allowed, and stay online."
              },
              {
                label: "Language",
                detail: "Press Win + Space and pick a supported language. Use English for the test."
              },
              {
                label: "Retry",
                detail: "Click the empty line in Notepad, press Win + H, wait for Listening and say “Order the narrow rolls.”"
              }
            ]
          }
        },
        {
          intro: "If there’s no message and simply no text, Microsoft suggests adjusting the microphone’s input level and checking the selected device under System → Sound → Input. Then check Online speech recognition. The path for each version is on Microsoft’s",
          link: "https://support.microsoft.com/en-us/windows/privacy/speech-voice-activation-inking-typing-and-privacy",
          label: "speech privacy page",
          outro: ". If the switch is locked on a work PC, ask your administrator before retrying."
        },
        "A working microphone confirms only the input path. Voice typing still needs internet access and online speech recognition."
      ]
    },
    {
      label: "The retry",
      title: "Make the new line unmistakable",
      body: [
        "Click the empty line below Stock. Press Win + H, wait for Listening and say “Order the narrow rolls.” Click the panel microphone to stop. If you get the words, change “narrow” to “wide” by hand. Then go back to the supplier request and check for a delayed result before you dictate a fresh line there.",
        "If Notepad works and only the supplier form fails, the problem is in that field, not in voice typing. Keep the line in Notepad and paste it into the form if the form allows it.",
        "If online speech recognition is locked and IT permits approved installs, a separate desktop dictation app is another route. Sensay runs on Windows 10 and 11 on x64. Click in the Notepad line, hold its recording shortcut, say the test phrase and release. The text is inserted at the cursor. Its hosted recognition also needs internet access, and your workplace decides which services may process speech."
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
    "A007"
  ]
};
