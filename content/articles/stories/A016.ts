import type { StorySource } from "./types";

export const story016: StorySource = {
  id: "A016",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Desktop messages",
  headline: [
    "Speech to text",
    "in WhatsApp Desktop"
  ],
  summary: "Click in the WhatsApp message box and start your computer’s dictation tool. In Windows 11, press Windows + H and wait for it to listen. Speak, stop the tool and check that you can edit a word before sending. WhatsApp’s voice recorder makes an audio message.",
  cover: {
    type: "comparison",
    title: "What will the recipient get?",
    criterion: "Check",
    options: [
      {
        label: "Dictated text"
      },
      {
        label: "Voice message"
      }
    ],
    rows: [
      {
        label: "Start",
        values: [
          "Click in the message box and start desktop dictation.",
          "Use WhatsApp’s voice recording control if available."
        ]
      },
      {
        label: "Result",
        values: [
          "Words in the draft that you can correct.",
          "Recorded speech the recipient can play."
        ]
      },
      {
        label: "Best for",
        values: [
          "A gate number someone needs to copy.",
          "The way a name sounds."
        ]
      }
    ]
  },
  lead: "“Meet me at gate fourteen.” Your friend is in a station with a loudspeaker overhead. You want them to see two digits without playing anything.",
  chapters: [
    {
      label: "A dry run",
      title: "Can you change the gate?",
      body: [
        {
          intro: "Use a connected Windows 11 PC with a working microphone. For a first attempt, open an empty Notepad document. Use",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: " to say the sentence above. Click the Windows microphone button to stop listening."
        },
        "Change “fourteen” to “14” by hand. Now imagine the departure board updates. You should be able to replace the 4 with a 7 and leave the rest of the sentence alone."
      ]
    },
    {
      label: "In the chat",
      title: "Keep the number visible",
      body: [
        "Check the contact in WhatsApp Desktop. Click where you normally type and repeat the same Windows steps with the current gate. If voice typing works in Notepad alone, finish the text there and paste it once into the empty message box.",
        {
          intro: "If you see a recording timer or a sound wave in WhatsApp, stop and check which tool you started. Use the discard control for an unwanted",
          link: "https://faq.whatsapp.com/657157755756612",
          label: "voice message",
          outro: " if it is still pending. Practice the text route outside the chat whenever you’re unsure."
        }
      ]
    }
  ],
  cta: [
    "Check the",
    "departure board.",
    "Compare the two digits with the latest gate and check the contact again. Send only when both match."
  ],
  related: [
    "A056",
    "A160"
  ]
};
