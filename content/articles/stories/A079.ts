import type { StorySource } from "./types";

export const story079: StorySource = {
  id: "A079",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-15T16:22:09Z",
  topic: "Windows shortcuts",
  headline: [
    "Pick a push-to-talk key",
    "on Windows"
  ],
  summary: "Win + H starts built-in Windows voice typing. For push to talk, check your app’s own shortcut. Test it in Notepad before using it with your slides, especially if you also press arrow keys while speaking.",
  cover: {
    type: "decision-tree",
    title: "Is this combination available?",
    question: "Would another command fire during the hold, for example if you press an arrow while holding Ctrl + Windows?",
    yes: {
      label: "Yes, it’s busy",
      detail: "Leave that command alone. Try another supported binding or a different input method."
    },
    no: {
      label: "No known conflict",
      detail: "Try a short hold in Notepad. Release both keys before using the arrow. Check for side effects."
    }
  },
  lead: "Imagine you’re narrating a slide deck. Your right hand is on the mouse. Your left hand can reach Ctrl and the Windows key together, but it’s also the hand you use to move between virtual desktops.",
  chapters: [
    {
      label: "Before assigning",
      title: "Look for a longer shortcut",
      body: [
        "On a connected Windows 11 PC, put the cursor in Notepad and press Win + H once. Say “Next slide” and stop with the microphone button. That gives you a sample of the built-in control. To record only while you hold a key, write down your app’s current binding first. Look at the push-to-talk choices in your app and the shortcuts in your presentation software. If the recording key is fixed, you can still decide whether the tool fits this job.",
        {
          intro: "A conflict can involve a third key. On Windows,",
          link: "https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows",
          label: "Windows + Ctrl + Right Arrow",
          outro: " switches virtual desktops when another desktop is available to the right. With Ctrl + Windows held for recording, pressing Right Arrow to advance a slide could take you elsewhere."
        },
        "If you regularly advance slides while speaking, pick a different supported shortcut that leaves the arrow command alone. If you advance only between sentences, try releasing both keys first."
      ]
    },
    {
      label: "A clean release",
      title: "Test the gap between sentences",
      body: [
        "Save your work. In a blank Notepad document, hold the candidate shortcut. Once the recording indicator appears, say “This slide shows the river.” Release the entire combination and wait. You want one sentence, no new window and no recording left running.",
        "After release, press Left Arrow once. The caret should move within the line. If another action fires, stop the test and restore the old binding. If holding the keys feels awkward, try another option even if the text is perfect."
      ]
    }
  ],
  cta: [
    "Try two",
    "slides.",
    "Rehearse on a copy of the deck with no audience. Check the slide advances between recordings and the desktop stays put."
  ],
  related: [
    "A091",
    "A007"
  ]
};
