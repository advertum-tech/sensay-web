import type { StorySource } from "./types";

export const story158: StorySource = {
  id: "A158",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-20T17:22:21Z",
  topic: "Punctuation",
  headline: [
    "Do you have to say",
    "punctuation out loud?"
  ],
  summary: "Try voice typing commands on a short sentence first. Say “Wait comma Sam period” in English and check for a single comma and period. If the commands appear as words, check the active tool and language before trying again. To compare Word, Google Docs and WhatsApp, dictate “Hola, Marta. Llego mañana.” with the same tool and language in all three, then try each app’s own tool separately.",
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
      label: "Three apps",
      title: "Compare one Spanish sentence in Word, Docs and WhatsApp",
      body: [
        "Use “Hola, Marta. Llego mañana.” It checks a comma after a greeting, a period between two sentences and the ñ in “mañana.” Open three empty places on the same computer: a new Word document, a new Google Docs document and the message field of a WhatsApp chat with yourself or a test contact. Don’t send the WhatsApp message.",
        "Round one keeps one tool and one language for all three windows. That way any difference comes from the window, not from a different recognizer. Pick one of these and don’t switch until all three rows are filled.",
        {
          intro: "On Windows 10 or 11, switch the input language to Spanish with Win + Space and press Win + H in each field. Microsoft’s",
          link: "https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f",
          label: "voice typing guide",
          outro: " lists Spanish (Spain) and Spanish (Mexico), with “coma” for a comma and “punto” for a period. Its settings also include Automatic punctuation. Decide once whether you say the marks or rely on automatic punctuation, and do the same in all three windows. With spoken marks, say “Hola coma Marta punto Llego mañana punto.”"
        },
        {
          intro: "On a Mac, add Spanish to Dictation languages under System Settings → Keyboard and start Dictation in each field. Apple’s",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Dictation guide",
          outro: " says Dictation inserts commas and periods automatically in supported languages. Say the sentence without mark names. Pause briefly after “Hola” for the comma and a little longer after “Marta” for the period."
        },
        "Round two tries the tools built into the apps, one at a time. Fill a new set of rows for these, because the recognizer has changed. Use the same mode as in round one where the tool offers it: spoken marks or automatic punctuation.",
        {
          intro: "In Word, Dictate with Spanish chosen under the gear icon. Microsoft’s",
          link: "https://support.microsoft.com/en-gb/word/dictate-your-documents-in-word",
          label: "Word dictation guide",
          outro: " lists Spanish (Spain) and Spanish (Mexico), the spoken marks “coma” and “punto,” and an auto-punctuation option where the language supports it."
        },
        {
          intro: "In Google Docs, Tools → Voice typing supports Spanish, but",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Google’s help",
          outro: " says voice commands, including spoken punctuation, are available only in English. Expect to type the comma and periods yourself in Spanish. Google also says the browser controls the speech-to-text service, so the result can change with the browser."
        },
        "For WhatsApp on a computer, stay with your round-one system dictation. This article doesn’t describe a separate WhatsApp dictation tool for the desktop.",
        {
          template: "System: \nLanguage: Spanish\nMode: spoken marks / automatic punctuation\n\nRound 1 · tool: \nWord · comma after Hola: · period after Marta: · final period: · ñ in mañana: · other word errors: \nDocs · comma after Hola: · period after Marta: · final period: · ñ in mañana: · other word errors: \nWhatsApp · comma after Hola: · period after Marta: · final period: · ñ in mañana: · other word errors: \n\nRound 2 · Word Dictate · comma: · periods: · ñ: · other word errors: \nRound 2 · Docs Voice typing · comma: · periods: · ñ: · other word errors: ",
          label: "Results to fill in"
        },
        "Read the results in two ways. Inside round one, the recognizer is the same, so compare the three windows with each other. If “Hola Marta” has no comma in all three, the tool or your way of speaking caused it, not the apps. If only one window differs, dictate into that field once more. If the difference repeats, it belongs to that app’s field, for example a field that changed or dropped a mark after insertion. Fix that mark by hand in that app, or dictate in another window and paste. If it doesn’t repeat, it was a one-off recognition result.",
        "For round two, compare each app with its own round-one row: Word Dictate against the system tool in Word, Docs Voice typing against the system tool in Docs. Don’t rank Word Dictate against Docs Voice typing as a verdict on the apps, because both the app and the recognizer differ there. If you use Sensay, it’s one tool you can keep for all three windows on Mac, Windows or Linux: click in each field, hold the recording shortcut, say the sentence and release. Its site lists Spanish among 50+ languages. Check the comma yourself."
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
