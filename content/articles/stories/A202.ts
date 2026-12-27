import type { StorySource } from "./types";

export const story202: StorySource = {
  id: "A202",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Writing fiction",
  headline: [
    "Dictation for writers",
    "who need consistent character names"
  ],
  summary: "For a novel, start with a baseline: Apple Dictation on a Mac, voice typing on Windows, or Sensay on Linux. If recurring names cause most of your repairs, compare it with an app that has a word list, such as Wispr Flow’s Dictionary on Mac or Windows or Handy’s Custom Words on Linux. Judge by the repairs left in a later scene, and check that the fix for one name doesn’t change a similar one.",
  cover: {
    type: "comparison",
    title: "Two scenes with one name",
    criterion: "Check",
    options: [
      {
        label: "Built-in dictation"
      },
      {
        label: "App with a word list"
      }
    ],
    rows: [
      {
        label: "First scene",
        values: [
          "Dictate both names and count repairs.",
          "Count the actions to add Maro to the word list, then dictate both names."
        ]
      },
      {
        label: "Dialogue",
        values: [
          "Stop the line, press Return or Enter once by hand. Check the break.",
          "Stop the line, press Return or Enter once by hand. Check the break."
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
        "Write a tiny cast list outside the draft. Captain Maro. Ship Marrow. In a copy of the chapter, dictate the following exchange in two takes, pressing Return (Enter on Windows and Linux) by hand for the change of speaker.",
        "“Where’s Maro?” asked Nell.",
        "“Still aboard the Marrow,” said Kit.",
        "Use the same two lines on every computer and in every app you try. Two lines of dialogue are enough to show a wrong name, a lost speaker break and a missing quotation mark."
      ]
    },
    {
      label: "Your system",
      title: "Pick a baseline and a word list for your computer",
      body: [
        {
          intro: "On a Mac, use the shortcut in System Settings → Keyboard → Dictation for the baseline. Say Nell’s line, press Escape to stop, then press Return once by hand before Kit’s line.",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple Dictation",
          outro: " also stops after 30 seconds of silence."
        },
        {
          intro: "On Windows, click in the chapter copy and press Windows logo key + H to start",
          link: "https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f",
          label: "voice typing",
          outro: ". It needs an internet connection. Say “Stop dictation” when you finish a line."
        },
        {
          intro: "For the word list on Mac or Windows, try",
          link: "https://docs.wisprflow.ai/articles/4052411709-teach-flow-your-words-with-the-dictionary",
          label: "Wispr Flow’s Dictionary",
          outro: ". Select Add new and enter Maro with the spelling and capitalization you want. Flow also has a Linux app, but its Dictionary page lists Mac, Windows, iOS and Android."
        },
        {
          intro: "On Linux, or on any system where you want audio to stay on your computer, try Handy’s Custom Words. Handy offers",
          link: "https://handy.computer/download",
          label: "builds for Mac, Windows and Linux",
          outro: ", and its models run on your computer. On Linux without a word list, Sensay gives you the baseline count (see below)."
        },
        {
          intro: "Superwhisper offers",
          link: "https://superwhisper.com/linux",
          label: "Linux builds",
          outro: " for x86-64 and ARM, which need Wayland and systemd. Its Vocabulary guide doesn’t say which desktop builds include the feature, so look for the Vocabulary page in your copy before you plan the test around it."
        },
        "If you want a baseline count on Windows x64 or Linux before adding any word list, Sensay works on macOS, Windows and Linux. Click in the chapter copy, hold the recording shortcut, say the first line and release. The text lands at your cursor. Sensay is free for a limited time and needs no account.",
        "We checked these publisher pages on December 20, 2026. We didn’t run the apps on your two lines, so the counts in the next chapters are yours to fill in."
      ]
    },
    {
      label: "A second scene",
      title: "Keep the names in play",
      body: [
        "In the word-list app, add Maro with the intended spelling. Hold your push-to-talk shortcut for each line. Release and wait for the first line to appear, press Return or Enter once by hand, then record and release for the second line. A word-list entry can help spelling, but only the sentence tells you which name belongs there.",
        "Leave both drafts for a minute. Come back and start a fresh take in each. “Maro watched the Marrow leave without her.” If the spellings collapse into one, a global replacement will also change a correct occurrence.",
        {
          intro: "Watch for that in apps that correct after the fact.",
          link: "https://handy.computer/docs/advanced",
          label: "Handy’s Custom Words",
          outro: " automatically corrects similar-sounding words to match your list. Maro and Marrow sound alike, so check every Marrow in the fresh take. If Marrow turns into Maro, lower the Word Correction Threshold in Handy’s Debug settings and repeat the fresh take. If the ship still changes, remove Maro from the list and count the captain’s name as a manual repair."
        },
        {
          intro: "Superwhisper separates two tools on its",
          link: "https://superwhisper.com/docs/get-started/interface-vocabulary.md",
          label: "Vocabulary page",
          outro: ". Vocabulary words are sent with your audio as recognition hints. Replacements run after transcription, exactly as you define them. A replacement from “marrow” to “Maro” would rename the ship every time. For two names that sound alike, add Maro as a vocabulary word and leave replacements out."
        },
        {
          intro: "If your dialogue also loses who is speaking, see",
          storyId: "A203",
          label: "speaker changes in fiction dialogue",
          outro: "."
        }
      ]
    },
    {
      label: "The cost",
      title: "Count the chapter repairs",
      body: [
        "Fill in one card for the first lines and one for the fresh sentence after the break, for each setup. Judge by the fresh-sentence card. Write down the computer and the input method, because a count from Apple Dictation on a Mac says nothing about Handy on Linux.",
        {
          label: "One setup",
          template: "Computer and system —\nTake (first lines or fresh sentence) —\nInput method (built-in, or app with word list on/off) —\nWrong Maro —\nWrong Marrow —\nSpeaker breaks fixed —\nQuotation marks fixed —\nWord-list setup actions —"
        },
        "Mark each wrong name, speaker break and missing quotation mark. Count the initial word-list setup separately. If a new entry costs three actions and saves one action per chapter, it draws even after three chapters. If it makes the ship’s name wrong too, subtract those repairs from the savings.",
        "Stay with the built-in tool if most work is punctuation you prefer to type anyway. Try a word list when the net saving continues in new scenes. If you write on two computers, compare the setups you can use on both before you settle on one.",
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
