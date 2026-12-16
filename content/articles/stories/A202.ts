import type { StorySource } from "./types";

export const story202: StorySource = {
  id: "A202",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Writing fiction",
  headline: [
    "Dictating character names",
    "on a Mac"
  ],
  summary: "For a novel on Mac, try Apple Dictation as a baseline. If recurring names drive most of your corrections, compare it with Wispr Flow’s personal dictionary. Judge by the repairs left in a later scene after a break.",
  cover: {
    type: "comparison",
    title: "Two scenes with one name",
    criterion: "Check",
    options: [
      {
        label: "Apple Dictation"
      },
      {
        label: "Wispr Flow"
      }
    ],
    rows: [
      {
        label: "First scene",
        values: [
          "Dictate both names and count repairs.",
          "Time the Maro entry in Dictionary, then dictate both names."
        ]
      },
      {
        label: "Dialogue",
        values: [
          "Press Return once. Check the break.",
          "Press Return once. Check the break."
        ]
      },
      {
        label: "Next scene",
        values: [
          "Count repairs to Maro and Marrow again.",
          "Check whether the saved spelling helps the captain or changes the ship."
        ]
      }
    ]
  },
  lead: "Your copy editor can fix one occurrence of “Marrow”. The problem starts when your captain is called Maro, the ship is called Marrow and they both turn up in chapter twelve.",
  chapters: [
    {
      label: "The cast",
      title: "Give the captain one line",
      body: [
        "Write a tiny cast list outside the draft. Captain Maro. Ship Marrow. In a copy of the chapter, dictate the following exchange in two takes, pressing Return by hand for the change of speaker.",
        "“Where’s Maro?” asked Nell.",
        "“Still aboard the Marrow,” said Kit.",
        {
          intro: "For the baseline use the shortcut in System Settings → Keyboard → Dictation. Press Escape at each stop.",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple Dictation",
          outro: " also stops after 30 seconds of silence."
        }
      ]
    },
    {
      label: "A second scene",
      title: "Keep the names in play",
      body: [
        {
          intro: "In",
          link: "https://docs.wisprflow.ai/articles/4052411709-teach-flow-your-words-with-the-dictionary",
          label: "Flow’s Dictionary",
          outro: ", add Maro with the intended spelling. On the Mac, hold your push-to-talk shortcut for each line. Release and wait for the first line to appear, press Return once by hand, then record and release for the second line. A dictionary entry can help spelling, but only the sentence tells you which name belongs there."
        },
        "Leave both drafts for a minute. Come back and start a fresh take in each. “Maro watched the Marrow leave without her.” If the spellings collapse into one, a global replacement will also change a correct occurrence."
      ]
    },
    {
      label: "The cost",
      title: "Count the chapter repairs",
      body: [
        "Mark each wrong name, speaker break and missing quotation mark. Count the initial dictionary setup separately. If a new entry costs three actions and saves one action per chapter, it draws even after three chapters. If it makes the ship’s name wrong too, subtract those repairs from the savings.",
        "Stay with the built-in tool if most work is punctuation you prefer to type anyway. Try a dictionary when the net saving continues in new scenes.",
        {
          intro: "If you lose the next sentence while looking up a character, try the",
          storyId: "A073",
          label: "long-pause test on Mac",
          outro: ". Count restarts separately from spelling repairs.",
        }
      ]
    }
  ],
  cta: [
    "Search for",
    "both spellings.",
    "Read the whole line around each match. Does the spelling fit the captain or the ship?"
  ],
  related: [
    "A039",
    "A203"
  ]
};
