import type { StorySource } from "./types";

export const firstLine: StorySource = {
  id: "A001",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  topic: "Getting started",
  headline: ["How to type with your voice", "on a computer"],
  summary: "Try the built-in Dictation shortcut on Mac or Win + H on Windows 11 with internet access. On Linux, choose a tool for your desktop. Click in a blank note, start dictation, speak and stop. Paste if needed and check that you can edit the words.",
  cover: {
    type: "flowchart", title: "Your first line with English dictation set up",
    steps: [
      { icon: "field", label: "Find the cursor", detail: "Click inside a new note. Look for the blinking cursor in the body." },
      { icon: "voice", label: "Speak", detail: "Start dictation. When it’s listening, say “The lamp needs a new shade.”" },
      { icon: "text", label: "Stop and check", detail: "Stop with your tool’s control. Stay in the note. If your tool only copies the text, paste it here." },
      { icon: "field", label: "Make an edit", detail: "Type “blue” and a space before “shade.” Look for “a new blue shade.”" },
    ],
  },
  lead: "Suppose you say “The lamp needs a new shade.” A voice recorder lets you play that sentence back. With dictation, you can go back later and add “blue” with the keyboard.",
  chapters: [
    {
      label: "A blank note",
      title: "Give the words somewhere to go",
      body: [
        "Start a list of things to fix at home. Open a new note or an empty document. Click in the writing area and type “Repairs” with the keyboard. Press Enter or Return. You should see a blinking cursor on the line below the heading.",
        "If “Repairs” brought up a list of old notes, you typed into search. Clear the search, create a note and try the heading again. That little check saves you from having to diagnose a perfectly good microphone.",
      ],
    },
    {
      label: "Your computer",
      title: "How do you turn dictation on?",
      body: [
        "Use a working microphone and a language your tool recognizes. If it has a language selector, choose English for this example. You can also try a sentence in your own supported language and make a similar edit. For work documents, check whether you’re allowed to use an online speech service.",
        { intro: "Mac. In System Settings → Keyboard, turn on Dictation and check the language and shortcut. Back in Notes, use that shortcut to start. Press Escape to finish. If Voice Control is already on, use its dictation mode instead. See", storyId: "A004", label: "voice typing on a Mac" },
        { intro: "Windows 11. Open Notepad and stay online. If needed, use Win + Space to switch to an installed input language that matches your speech. Press Win + H, wait for Listening and click the microphone button when you finish. See", storyId: "A006", label: "the Windows 11 walkthrough" },
        { intro: "Linux. If you have a dictation app, check its recording shortcut. Otherwise,", storyId: "A008", label: "choose a Linux tool for your desktop", outro: ". You’ll need to know how it gets text into your editor. Some setups copy the words for you to paste." },
        { intro: "Want the same hold-and-release gesture across computers? Check the", link: "https://www.sensay.app/download", label: "Sensay installer for your system", outro: ". Once it’s set up, hold your recording shortcut while you speak and release it to finish. Hosted recognition sends audio over the internet. You can finish this exercise with the built-in options on Mac and Windows." },
      ],
    },
    {
      label: "The blue shade",
      title: "Add the color without starting over",
      body: [
        "Click below “Repairs” again. Start your chosen tool, say “The lamp needs a new shade” and stop dictation. Keep the note in front. If you chose a clipboard workflow, paste the result there yourself.",
        "Read the line. If you got “shape,” correct it to “shade” first. Click just before the s in “shade” and type “blue” followed by a space. The finished line should read “The lamp needs a new blue shade.”",
        "If all you have is a play button and a duration, you may have recorded a voice message. Return to the note and use the dictation control for your computer. When you can change the color by editing a word, you have text you can reuse, even in a draft to the repair shop.",
      ],
    },
  ],
  cta: ["Try a", "second repair.", "Add a line to the same list by voice. Change one detail with the keyboard and check that the lamp still has its blue shade."],
  related: ["A003", "A013"],
};
