import type { StorySource } from "./types";

export const windowsAccess: StorySource = {
  id: "A080",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  topic: "Windows permissions",
  headline: ["Microphone access for dictation", "in Windows 11"],
  summary: "Open Settings → Privacy & security → Microphone. Check Microphone access and Let apps access your microphone. For a desktop program, also check Let desktop apps access your microphone. That switch applies to desktop apps as a group.",
  cover: {
    type: "mind-map", title: "Windows 11 · Settings → Privacy & security → Microphone",
    topic: "Which switch covers my app?",
    branches: [
      { label: "Device", detail: "Check Microphone access first. Ask the administrator if it’s locked." },
      { label: "App access", detail: "Check Let apps access your microphone. Expand the list to see individual controls." },
      { label: "Listed app", detail: "If your app has its own switch, check that it’s on as well." },
      { label: "Desktop program", detail: "Let desktop apps access your microphone is shared. Only enable it if that scope is acceptable." },
    ],
  },
  lead: "The Windows microphone test plays your voice back perfectly. Then you open the list of apps allowed to use the mic, scroll to the right letter and find nothing where your dictation program should be.",
  chapters: [
    {
      label: "The missing name",
      title: "Why isn’t there a switch for my program?",
      body: [
        { intro: "Windows provides individual switches for some apps. A traditional desktop program can fall under a single shared setting. You may see its name in an activity list without getting a switch next to it. Microsoft explains the distinction in its", link: "https://support.microsoft.com/en-gb/windows/privacy/windows-camera-microphone-and-privacy", label: "microphone privacy guide" },
        "Suppose you installed your dictation program from a desktop EXE. You can already hear your test recording in Windows. Before reinstalling the program or buying a new headset, check the group setting.",
      ],
    },
    {
      label: "The controls",
      title: "Follow the permission down the page",
      body: [
        { intro: "Choose Start → Settings → Privacy & security → Microphone. The labels here are for Windows 11. You can also follow", link: "https://support.microsoft.com/en-us/windows/privacy/turn-on-app-permissions-for-your-microphone-in-windows", label: "Microsoft’s permission instructions" },
        "First check Microphone access. If the switch is off, apps can’t use the microphone through this setting. On a managed computer, ask the administrator if a control is locked or you’re unsure about policy.",
        "Next check Let apps access your microphone. Expand the list. If the dictation app has its own switch, it needs to be on as well. If you’re looking for a desktop program, scroll down to Let desktop apps access your microphone.",
        "That desktop switch affects other desktop programs too. If your requirement is to allow a single program and nothing else, leave the shared setting alone and ask IT about an approved option. If the scope is acceptable and you’re allowed to change it, turn it on.",
      ],
    },
    {
      label: "The retest",
      title: "Can the app hear the same mic?",
      body: [
        "Reopen your dictation program. If it has an input menu, select the device that passed the Windows test. Open a blank document in Notepad and leave the cursor in it.",
        "Use an English-capable service for this example and check the connection if recognition runs online. Start the recording in your dictation app, say “The parcel is at reception” and stop. If you use Sensay, hold its recording shortcut while speaking and release it at the end.",
        "Check the result in Notepad. If your app shows a correct transcript but the document is blank, it already heard you. Check the target field or the app’s paste method next. If recording never starts, confirm the shortcut and compare the selected input with the one that worked in Windows.",
      ],
    },
  ],
  cta: ["Keep the", "same microphone.", "Repeat the parcel sentence with the device that passed the Windows test. Check whether the dictation app produces those words."],
  related: ["A043", "A078"],
};
