import type { StorySource } from "./types";

export const story158: StorySource = {
  id: "A158",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-15T16:22:09Z",
  topic: "Punctuation",
  headline: [
    "Do you have to say",
    "punctuation out loud?"
  ],
  summary: "Try voice typing commands on a short sentence first. Say “Wait comma Sam period” in English and check for a single comma and period. If the commands appear as words, check the active tool and language before trying again.",
  cover: {
    type: "comparison",
    title: "Can you get “Wait, Sam.”?",
    criterion: "Check",
    options: [
      {
        label: "Automatic punctuation"
      },
      {
        label: "A spoken command"
      }
    ],
    rows: [
      {
        label: "Say",
        values: [
          "Wait Sam. Pause briefly after Wait. Speak no mark names.",
          "With supported English commands, say “Wait comma Sam period.”"
        ]
      },
      {
        label: "Look for",
        values: [
          "One comma after Wait and one final period.",
          "Marks in place of the words “comma” and “period.”"
        ]
      },
      {
        label: "Repair",
        values: [
          "Type any missing marks.",
          "Remove spoken words or duplicate marks and correct by hand."
        ]
      }
    ]
  },
  lead: "“Please call May” asks someone to call a person. “Please call, May” asks May to make the call. One small mark changes who picks up the phone.",
  chapters: [
    {
      label: "Two lines",
      title: "Find out what your microphone understands",
      body: [
        "Use a blank note. For the first attempt, say just the two words “Wait” and “Sam” with the brief pause shown above. Stop dictation before checking the result. A pause is a cue a tool might use. It doesn’t guarantee a comma.",
        {
          intro: "In",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: ", check the automatic punctuation setting and the list of commands for your language. With US English selected, start a separate line and try the command example above. Stop and count the marks. If you get “Wait comma Sam,” correct the line manually."
        }
      ]
    },
    {
      label: "Line breaks",
      title: "Test a second command on the same sentence",
      body: [
        {
          intro: "With English selected in",
          link: "https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web",
          label: "Word Dictate",
          outro: ", try “Wait comma Sam period new line Call May period.” You want “Wait, Sam.” above “Call May.” Stop recording and count the lines. A literal “new line” tells you the command did not take effect."
        },
        "With Apple Dictation, “new line” gives one Return and “new paragraph” gives two. For a two-line message, try the first command. If the recipient’s name lands on a line of its own, repair the break by hand before sending."
      ]
    },
    {
      label: "The reader",
      title: "Check the sentence that matters",
      body: [
        {
          intro: "On a Mac,",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple’s Dictation guide",
          outro: " describes automatic punctuation in supported languages. Other tools can interpret the same sounds differently. Repeat the two-line trial after changing tools or languages, using the new tool’s documented commands."
        },
        "Go back to May. Ask yourself who should place the call. Even flawless automatic punctuation can’t settle that question for you."
      ]
    }
  ],
  cta: [
    "Give May",
    "a clear job.",
    "If May should call Luis, try “May, please call Luis.” Check the comma and both names before sending."
  ],
  related: [
    "A044",
    "A175"
  ]
};
