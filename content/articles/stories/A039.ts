import type { StorySource } from "./types";

export const story039: StorySource = {
  id: "A039",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Mac alternatives",
  headline: [
    "When to replace",
    "Mac Dictation"
  ],
  summary: "Keep Apple Dictation if it gives you editable text where you need it and the controls suit you. If the sticking point is stopping precisely, try a hold-to-talk tool. If one field stays empty, check that field before changing apps.",
  cover: {
    type: "decision-tree",
    title: "Is Apple Dictation enough on this Mac?",
    question: "Can you get the right words into your usual fields and stop comfortably when you want?",
    yes: {
      label: "Keep it",
      detail: "There’s no setup cost for another tool. Retest if your workflow changes."
    },
    no: {
      label: "Identify the gap",
      detail: "Missing text? Try Notes. Awkward stop? Try a hold shortcut."
    }
  },
  lead: "A museum guide is describing a print. She wants to enter “Red ink on cream paper” and then turn to a colleague to ask about the date. Only the description belongs in the record.",
  chapters: [
    {
      label: "The cutoff",
      title: "Where does the description end?",
      body: [
        {
          intro: "With",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple Dictation",
          outro: " already enabled, place the cursor in a private test record. Use the shortcut shown in Keyboard settings. Say the description, press Escape and check that dictation has ended before speaking again. If Voice Control is on, it handles dictation separately."
        },
        "Try a harmless second sentence, “Which year?” Check whether you got just the description. If this felt natural, keep the built-in option."
      ]
    },
    {
      label: "The field",
      title: "What if the description never appeared?",
      body: [
        "Try the same words in Notes. If both attempts are blank, check the selected input and language first. If only the museum app is blank, type a word there by hand and check whether ordinary paste is permitted. A locked record needs editing access."
      ]
    },
    {
      label: "The gesture",
      title: "Try releasing a key at “paper”",
      body: [
        {
          intro: "If reaching for Escape interrupts the conversation, compare that with",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " on a compatible Mac. With the microphone and Accessibility permissions granted and the speech service reachable, hold the configured key, speak the description and release after “paper.” Wait for the text. Leave the cursor in the record."
        },
        "Use the same follow-up question after recording stops. If the full description appears without the question and the gesture feels easier, you have a concrete reason to switch. A key you can’t comfortably hold is a reason to keep looking."
      ]
    }
  ],
  cta: [
    "Look for",
    "the question.",
    "Compare both test descriptions. Keep a comfortable control that captures the whole description and leaves out “Which year?” in the app you use."
  ],
  related: [
    "A059",
    "A058"
  ]
};
