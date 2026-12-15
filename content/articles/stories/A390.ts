import type { StorySource } from "./types";

export const story390: StorySource = {
  id: "A390",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Russian input",
  headline: [
    "Type Russian by voice",
    "in an English editor"
  ],
  summary: "In desktop Google Docs, open Tools → Voice typing and choose Russian (Русский). Keep the menus in English. A keyboard layout controls typed keys, while the speech language tells the recognizer what to listen for.",
  cover: {
    type: "flowchart",
    title: "A Russian address in Google Docs",
    steps: [
      {
        label: "Language",
        detail: "Pick Russian on the voice typing panel."
      },
      {
        label: "Sound",
        detail: "Say “Меня зовут Анна” and stop the mic."
      },
      {
        label: "Address",
        detail: "Dictate the street and number in a second take."
      },
      {
        label: "Proof",
        detail: "Compare Анна, Мира and 12 with the address you were given."
      }
    ]
  },
  lead: "A street called Мира can turn into мира, a common word. Every letter is Cyrillic and the house number can be perfect. The capital letter still needs attention.",
  chapters: [
    {
      label: "The microphone menu",
      title: "Leave the interface alone",
      body: [
        {
          intro: "In an editable document in desktop Chrome, place the cursor on a blank line. Choose",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: ". In the microphone panel select Russian. Click the mic, allow the site if appropriate, say “Меня зовут Анна” and click again to stop."
        },
        "If you see an English guess at the sounds, look at that panel before changing your keyboard layout. Try typing one letter with the microphone off and undo it. That letter tells you which keyboard layout is active, not which language heard your name."
      ]
    },
    {
      label: "The house number",
      title: "Read the line as an address",
      body: [
        "Start a second take and say “Я живу на улице Мира, дом двенадцать.” Stop and compare with the supplied address. For a form that expects digits, enter 12 by hand if the tool spells out the number. Use the original name spelling even when the software offers a more common version.",
        {
          intro: "In a separate file test with",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2, multilingual Tiny and language ru, a synthetic reading of both sentences produced “Меня зовут Анна, я живу на улице мира, дом 12.” We changed мира to Мира in the address. In Docs the browser controls speech recognition, so your result may differ."
        }
      ]
    },
    {
      label: "Another app",
      title: "Keep the recipient’s spelling",
      body: [
        "Copy the checked text into an unsent draft. If typed corrections now come out in Latin letters, switch the keyboard input for those edits. To dictate in Docs again, look back at the microphone language."
      ]
    }
  ],
  cta: [
    "Locate the",
    "three details.",
    "Find Анна and Мира in the destination. Check both capitals by eye, then read the digits back in order. A correct number on the wrong street still fails the test."
  ],
  related: [
    "A393",
    "A160"
  ]
};
