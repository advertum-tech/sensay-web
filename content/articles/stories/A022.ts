import type { StorySource } from "./types";

export const story022: StorySource = {
  id: "A022",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-20T17:19:03Z",
  topic: "Word documents",
  headline: [
    "Dictate a paragraph",
    "in Microsoft Word"
  ],
  summary: "In Word for Microsoft 365, click in the paragraph and choose Home → Dictate. On a Mac, Option + F1 can start Word Dictate. If the button is missing, use Mac Dictation or press Win + H on Windows 10 or 11. Word 2013 and 2007 aren’t in Microsoft’s Dictate guide, so on those versions try Win + H in the document instead.",
  cover: {
    type: "comparison",
    title: "Two ways to fill the paragraph",
    criterion: "Check",
    options: [
      {
        label: "Word Dictate"
      },
      {
        label: "Sensay desktop"
      }
    ],
    rows: [
      {
        label: "Start",
        values: [
          "Word for Microsoft 365, 2024 or 2021. Sign in with a supported account. Click in the paragraph, choose Home → Dictate and wait for the mic. No Dictate in 2013 or 2007: use Win + H.",
          "Focus the paragraph. Hold the configured recording shortcut and wait for recording."
        ]
      },
      {
        label: "Finish",
        values: [
          "Stop with the active microphone control.",
          "Release and keep the paragraph focused."
        ]
      },
      {
        label: "Check",
        values: [
          "Review the words and paragraph style.",
          "Verify the inserted words and style. Insertion depends on permissions and focus."
        ]
      }
    ]
  },
  lead: "The annual report already has a heading called “Visitors.” You’re adding two sentences beneath it. If the first one turns up in the table of contents, it may have inherited the heading style.",
  chapters: [
    {
      label: "The insertion point",
      title: "Make room for body text",
      body: [
        "Open a practice copy you can edit. Find the heading and place the cursor in an empty paragraph directly below it. On Home, check Styles. Choose the document’s body style, often Normal. Leave the heading untouched."
      ]
    },
    {
      label: "Your edition",
      title: "Find the right control for your edition of Word",
      body: [
        {
          intro: "Check",
          link: "https://support.microsoft.com/en-gb/office/lifecycle/lc-account/about-office-what-version-of-office-am-i-using",
          label: "the product name",
          outro: " under File → Account → Product Information on Windows or Word → About Word on Mac. A Windows version and a Word edition answer different questions."
        },
        {
          intro: "If your edition should have Dictate but the button is missing,",
          storyId: "A156",
          label: "check the account and microphone",
          outro: " before changing tools.",
        },
        {
          intro: "If you’re deciding which microphone control to use on Windows 11,",
          storyId: "A192",
          label: "compare Word Dictate, Win + H and Sensay",
          outro: ". For a first paragraph, use the steps for your edition below.",
        },
        {
          intro: "Word for Microsoft 365 on Mac. Choose Home → Dictate or press Option + F1. Stop with Word’s microphone control. To try",
          link: "https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac",
          label: "Mac Dictation",
          outro: " instead, leave Word’s microphone off. Use the shortcut shown in System Settings → Keyboard → Dictation and press Escape to finish."
        },
        {
          intro: "Word for Microsoft 365 on Windows. Choose Home → Dictate. On a US keyboard, Microsoft also lists",
          link: "https://support.microsoft.com/en-us/accessibility/word/use-a-screen-reader-to-dictate-a-document-in-word",
          label: "Alt + the backquote key",
          outro: " for Word on Windows. Stop with the toolbar microphone. On Windows 10 or 11, Win + H starts Windows dictation separately in the same paragraph."
        },
        {
          intro: "Word 2016 or 2019 on Windows. Microsoft’s",
          link: "https://support.microsoft.com/en-us/office/dictate-your-documents-in-word-3876e05f-3fcc-418f-b8ab-db7ce0d11d3c",
          label: "Dictate guide",
          outro: " says Dictate isn’t available in Office 2016 or 2019 for Windows without Microsoft 365. If Home has no Dictate, use Windows input in the next steps. On a Mac, use the system shortcut above."
        },
        {
          intro: "Word 2016, 2019, 2013 or 2007 with Windows input. Click below Visitors. Check that you’re online, then press Win + H. Say “The west gallery reopened in May.” On",
          storyId: "A007",
          label: "Windows 10",
          outro: ", then say “Stop dictation.” On Windows 11, say “Stop listening” or press the microphone button on the voice typing menu. Make sure you can edit the sentence under Visitors."
        },
        "Windows input follows your input language. To switch it, press Win + Spacebar. In Italian (Italy), Microsoft lists “Termina dettatura” to stop.",
        {
          intro: "Word 2013 or 2007. Microsoft’s Dictate guide covers Word for Microsoft 365, Word for the web, Word 2024 and Word 2021. It doesn’t list Word 2013 or 2007, so don’t look for Home → Dictate there. According to Microsoft’s",
          link: "https://learn.microsoft.com/en-us/lifecycle/products/microsoft-office-2013",
          label: "lifecycle page",
          outro: ", extended support for Office 2013 ended in April 2023. Office 2007 support ended in October 2017."
        },
        {
          intro: "The Windows input path for 2013 and 2007 is your own check, not a documented feature of those Word versions. Microsoft’s",
          link: "https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f",
          label: "voice typing guide",
          outro: " asks only for an internet connection, a working microphone and the cursor in a text box. It doesn’t name any Word version. We checked Microsoft’s pages on December 20, 2026, not an old copy of Word."
        },
        {
          intro: "If nothing appears under Visitors, click in Notepad and try Win + H there. Text in Notepad but not in Word points to Word. Nothing in either points to the microphone, the connection or the input language: check",
          storyId: "A043",
          label: "microphone access",
          outro: " and try again. If Word still stays empty, type the sentence by hand. This article has no voice path for Windows versions older than 10."
        },
        {
          label: "Record your version check",
          template: "Word version (from Word’s Account or About screen):\nWindows version: \nInput language: \nHome → Dictate: present / missing\nWin + H in Word: text appeared under Visitors / nothing appeared\nWin + H in Notepad: text appeared / nothing appeared\nNext step: keep Win + H / check the microphone / type by hand"
        }
      ]
    },
    {
      label: "The recording",
      title: "Choose one microphone",
      body: [
        {
          intro: "For",
          link: "https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web",
          label: "Microsoft’s Dictate feature",
          outro: ", use a supported version of Word with a working mic and internet access. Check your Microsoft 365 sign-in and subscription if the button is missing. In Word for the web, check browser microphone permission too."
        },
        "Start the tool you picked above and wait for its listening indicator. Say “The west gallery reopened in May. Weekend tours resumed in June.” Stop with that tool’s control and fix punctuation by hand as needed.",
        {
          intro: "If you already use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " across several editors, try its hold shortcut in a second practice copy. With recording and insertion access and the speech service available, hold, say the same two lines and release. Keep focus in Word until the result appears."
        }
      ]
    },
    {
      label: "English commands",
      title: "Try a comma, a correction and a paragraph break",
      body: [
        "With Word Dictate set to English, try “In May comma the west gallery reopened period” in a spare paragraph. Look for one comma after May. To fix the month in a separate practice sentence, say “delete last word” just after saying “April,” then say “May.” Check what disappeared before continuing.",
        "For a paragraph break, check the commands available in the active tool. Word lists “new line” in its English guide. If “new paragraph” comes out as text, stop recording, remove those words and press Enter in Word. Apple Dictation treats “new paragraph” as two presses of Return, so check for an extra blank paragraph.",
        {
          intro: "Already have a recording of the gallery notes?",
          storyId: "A365",
          label: "Compare Dictate with Transcribe",
          outro: " before playing the file into a microphone."
        }
      ]
    },
    {
      label: "The outline",
      title: "Check where the paragraph belongs",
      body: [
        "Click in the new sentences and check the active style. If it’s a heading, apply the body style to that paragraph only. If the text joined the heading itself, separate it into a new paragraph before changing its style. Recheck that Visitors is still a heading."
      ]
    }
  ],
  cta: [
    "Keep the",
    "months straight.",
    "May belongs to reopening and June to tours. Confirm both dates in the body paragraph before saving your working copy."
  ],
  related: [
    "A019",
    "A160"
  ]
};
