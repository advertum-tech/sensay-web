import type { StorySource } from "./types";

export const story256: StorySource = {
  id: "A256",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  updatedAt: "2026-12-20T17:17:45Z",
  topic: "AI conversations",
  headline: [
    "Dictate a ChatGPT prompt",
    "or talk it through?"
  ],
  summary: "OpenAI’s help pages, checked on December 20, 2026, don’t name a keyboard shortcut for Dictate or Voice in ChatGPT. Click the microphone (Dictate) to get an editable draft, or start Voice for a spoken conversation. If you want a key, use your computer’s dictation in the message box: Win + H on Windows or the Dictation shortcut on a Mac. Sending stays a separate step.",
  cover: {
    type: "comparison",
    title: "Two ways to ask ChatGPT",
    criterion: "Check",
    options: [
      {
        label: "Dictate"
      },
      {
        label: "Voice"
      }
    ],
    rows: [
      {
        label: "Start",
        values: [
          "Click the microphone icon in the message box. No shortcut is documented.",
          "Select Start Voice on the web. No shortcut is documented."
        ]
      },
      {
        label: "Keyboard",
        values: [
          "Click in the box and use system dictation: Win + H on Windows or the Dictation shortcut on a Mac.",
          "No documented key. Start Voice with a click."
        ]
      },
      {
        label: "Result",
        values: [
          "An editable draft in the message box. You send it yourself.",
          "A spoken conversation begins and continues as you speak."
        ]
      },
      {
        label: "Goal",
        values: [
          "Prepare one exact written message.",
          "Explore a question through spoken turns."
        ]
      },
      {
        label: "Review",
        values: [
          "Edit the transcription before sending the message. Audio has already gone to the service.",
          "Expect the conversation to proceed as you speak. Check important details afterward."
        ]
      },
      {
        label: "Example",
        values: [
          "Check a title and a word limit.",
          "Hear several interpretations of a title."
        ]
      }
    ]
  },
  lead: "A radio producer needs a title for a piece about a night bus. First she wants to know what “The Last Run” makes people imagine. Later she needs a program listing that fits a very small box. She’d rather keep her hands on the keyboard, so her first question is which key starts the microphone.",
  chapters: [
    {
      label: "Shortcut",
      title: "Is there a ChatGPT dictation shortcut?",
      body: [
        {
          intro: "OpenAI’s",
          link: "https://help.openai.com/en/articles/12168547-voice-dictation-faq",
          label: "Voice Dictation FAQ",
          outro: " says to select the microphone icon (Dictate) to record a message, and that you can edit the text before you send it. On the web, you select Start Voice to begin a voice conversation. Neither that page nor the Voice FAQ names a keyboard shortcut for either action. Checked December 20, 2026."
        },
        {
          intro: "The desktop apps do document shortcuts, but they open a window, not the microphone. In ChatGPT Classic for Mac,",
          link: "https://help.openai.com/en/articles/9295234-using-the-chat-bar-files-and-screenshots-in-chatgpt-classic-for-mac",
          label: "Option + Space opens the chat bar",
          outro: ". You can change it under Settings → Chat bar → Keyboard shortcut."
        },
        {
          intro: "In ChatGPT Classic for Windows,",
          link: "https://help.openai.com/en/articles/9982051-using-the-chatgpt-windows-app",
          label: "Alt + Space opens the companion window",
          outro: ". OpenAI notes that the shortcut won’t work if another Windows app already uses it. You can change it under Settings → App → Companion window hotkey."
        },
        "After either shortcut opens the window, you still click the microphone to dictate. If your version shows a shortcut in its own settings or menus, trust what your app shows over this article.",
        {
          intro: "For a keyboard start that works in the browser and in the apps, use your computer’s own dictation in the ChatGPT message box. On Windows 10 or 11, click in the box and press Win + H. Microsoft describes this in",
          link: "https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f",
          label: "Use voice typing",
          outro: "."
        },
        {
          intro: "On a Mac, turn on Dictation under System Settings → Keyboard, click in the box and use the Dictation keyboard shortcut. Apple describes this in its",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Mac Dictation guide",
          outro: "."
        },
        "Both routes put an editable draft in the message box. Nothing is sent until you press Enter or click send. On Linux, or if you want the same hold-to-talk key on all three systems, Sensay is one option. Click in the message box, hold its recording shortcut, speak and release. The text is inserted at the cursor as a draft. Hosted recognition needs internet access."
      ]
    },
    {
      label: "Listen",
      title: "Explore the ambiguity",
      body: [
        {
          intro: "In ChatGPT where",
          link: "https://help.openai.com/en/articles/8400625-voice-mode-faq",
          label: "Voice",
          outro: " is available, start a voice conversation. Ask “If a radio piece were called The Last Run, what would you expect to hear?” Follow up on one interpretation. Does it sound like a race, a farewell or a bus route?"
        },
        "Use fictional material you’re allowed to share. If you have to approve every word first, skip this spoken exchange. You can ask the same exploratory question in a draft."
      ]
    },
    {
      label: "Read",
      title: "Set a limit you can check",
      body: [
        {
          intro: "End the conversation. In the message box, use the microphone labeled",
          link: "https://help.openai.com/en/articles/12168547-voice-dictation-faq",
          label: "Dictate",
          outro: ", or the system dictation from the first chapter. Record “Write one listing for The Last Run about the final night bus. Use at most twelve words including the title.” Finish recording and inspect the transcription before sending."
        },
        "If “including” came back as “excluding,” change it. With Dictate, the audio goes to the service for transcription before this edit. For material that cannot leave your computer, use an approved local workflow instead.",
        {
          intro: "If the box stays empty,",
          storyId: "A152",
          label: "check the ChatGPT microphone and draft",
          outro: " before repeating the prompt."
        }
      ]
    }
  ],
  cta: [
    "Count the",
    "title too.",
    "“The Last Run” uses three of the twelve words. Count the remaining words in the answer and check that a listener would expect a bus."
  ],
  related: [
    "A024",
    "A255"
  ]
};
