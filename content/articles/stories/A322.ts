import type { StorySource } from "./types";

export const story322: StorySource = {
  id: "A322",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  updatedAt: "2026-12-20T17:21:16Z",
  topic: "Screen readers",
  headline: [
    "Use dictation with Narrator",
    "on Windows 11"
  ],
  summary: "Have Narrator identify the focused item before you dictate. Stop voice typing, return to the editing area and ask Narrator to read the paragraph. Hearing a control name or a listening alert alone doesn’t confirm that your words reached the document. If Narrator echoes each letter or word as you type, turn off only that item under Have Narrator announce when I type, and note your settings first so you can restore them.",
  cover: {
    type: "flowchart",
    title: "An audio check in a practice document",
    steps: [
      {
        label: "Focus",
        detail: "Use Narrator + Tab to hear the current item. Find the paragraph starting with “Route.”"
      },
      {
        label: "Dictate",
        detail: "Online with US English input, press Win + H and say “Take the ferry.” Say “Stop listening” and verify the stop."
      },
      {
        label: "Read back",
        detail: "In that paragraph, press Narrator + Ctrl + K. Listen for both “Route” and “Take the ferry.”"
      }
    ]
  },
  lead: "You hear “Take the ferry” while speaking. Did that come from feedback as you dictated, or is it part of the itinerary? Ask for the paragraph again with the microphone off.",
  chapters: [
    {
      label: "Before speaking",
      title: "Give the paragraph a name",
      body: [
        "With Narrator running, open a disposable Notepad document. Type “Route” followed by a space. Press Narrator + Tab for the current item, then Narrator + Ctrl + K for the current paragraph. Confirm that you hear “Route.” Use your configured Narrator key, usually Caps Lock or Insert.",
        {
          intro: "If the current item is a toolbar or a search box, navigate back into the document before continuing. These are",
          link: "https://support.microsoft.com/en-us/accessibility/windows/narrator/chapter-4-reading-text",
          label: "Narrator reading commands",
          outro: ". Ctrl interrupts reading if you need a quiet moment."
        }
      ]
    },
    {
      label: "After speaking",
      title: "Listen for the two parts together",
      body: [
        {
          intro: "With internet access, a working mic and English (US) input, start",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "voice typing",
          outro: " with Win + H. Wait for the listening cue. Say “Take the ferry,” pause and say “Stop listening.” If uncertain, use Win + Alt + H to reach the microphone control, inspect its state with Narrator and stop if active."
        },
        "Return to the document and read the paragraph again. Expect “Route” followed by “Take the ferry.” If you hear only “Route,” check nearby paragraphs and the focused item before repeating anything.",
        {
          intro: "If you find interface words in the text, try headphones and wait for announcements to finish before speaking. Microsoft says",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "voice typing’s echo cancellation",
          outro: " suppresses audio from your speakers, such as Narrator, so it shouldn’t end up in your text."
        }
      ]
    },
    {
      label: "Unwanted echo",
      title: "Find out what is speaking back",
      body: [
        "Suppose Narrator repeats every letter or word while you work, and you only want it to read when you ask. Find the source before you change anything. The settings below come from Microsoft’s Narrator guide, checked on December 20, 2026.",
        {
          intro: "Write down the current settings first. Press Win + Ctrl + N to open Narrator settings. Find Have Narrator announce when I type and expand Show all settings. Note which items are checked, especially Letters, numbers, and punctuation and Words. See",
          link: "https://support.microsoft.com/en-us/accessibility/windows/narrator/chapter-7-customizing-narrator",
          label: "Microsoft’s Narrator settings guide",
          outro: "."
        },
        {
          label: "Narrator settings before the change",
          template: "Letters, numbers, and punctuation: checked / unchecked\nWords: checked / unchecked\nOther checked items: \nWhat I changed: \nHow: checkbox / Narrator + 2\nDate: "
        },
        "Test 1, keyboard with the mic off. Make sure voice typing isn’t listening. Below the “Route” paragraph, press Enter to start a separate line and type the letter F. If Narrator says “F” right away, that’s the letters setting. Type “ox” and a space. If Narrator says “Fox”, that’s the words setting. Delete the test line afterwards.",
        "Test 2, voice. Click back at the end of the “Route” paragraph. Press Win + H, wait for the listening cue and say “Take the ferry.” Say “Stop listening.” Note what you heard while speaking: each word, a voice typing message, or nothing.",
        "Test 3, on request. Stay in the “Route” paragraph and press Narrator + Ctrl + K. You should hear the whole paragraph. This is the reading you want to keep.",
        "Remove only the echo you found. If Test 1 spoke letters, uncheck Letters, numbers, and punctuation. Microsoft lists Narrator + 2 as a shortcut for the same setting. Use the checkbox or the shortcut, not both: pressing Narrator + 2 after unchecking turns the echo back on. If Test 1 spoke words, uncheck Words. Leave the other items as you noted them. Repeat all three tests. Tests 1 and 2 should be quieter, and Test 3 should still read the paragraph.",
        "If Test 2 still speaks while Test 1 is quiet, the typing settings weren’t the source. Put them back as you noted. Next time it speaks during dictation, press Ctrl. Microsoft lists Ctrl as the key that stops Narrator reading. If the voice stops, it was Narrator. If it keeps going, the sound comes from the app or from voice typing, so look in that app’s settings for a sound or speech option. Microsoft’s Narrator and voice typing guides, checked on December 20, 2026, don’t describe a setting that silences Narrator only while voice typing is listening.",
        "To return to your old setup, open Narrator settings again and check the items from your note. If you used Narrator + 2, press it once more and type a letter to confirm."
      ]
    }
  ],
  cta: [
    "Check a",
    "second route.",
    "Start another paragraph with “Return” and dictate “Walk home.” Read each paragraph separately. The ferry belongs on the outward trip."
  ],
  related: [
    "A329",
    "A323"
  ]
};
