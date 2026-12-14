import type { StorySource } from "./types";

export const story059: StorySource = {
  id: "A059",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Mac keyboards",
  headline: [
    "Which key should you hold",
    "for dictation on a Mac?"
  ],
  summary: "In Sensay for Mac, try Globe (fn) if the key reaches macOS and you rarely use it for another action. Choose Right Option if Globe is busy or missing and your keyboard has a spare right Option key. Check your usual layout and symbols after a test sentence.",
  cover: {
    type: "comparison",
    title: "Which key can you spare?",
    criterion: "Check",
    options: [
      {
        label: "Globe (fn)"
      },
      {
        label: "Right Option"
      }
    ],
    rows: [
      {
        label: "Reach",
        values: [
          "Look for fn or the globe on your keyboard. Some external keyboards handle Fn internally.",
          "Check for the Option key on the right of the space bar. Left Option is a different key."
        ]
      },
      {
        label: "Conflict",
        values: [
          "Do you use it to switch input sources or start another dictation tool?",
          "Do you hold it to type symbols on this layout?"
        ]
      },
      {
        label: "Trial",
        values: [
          "Keep it if one hold records and the layout stays put.",
          "Keep it if dictation works and your usual symbol entry still works alone."
        ]
      }
    ]
  },
  lead: "You write product names in two alphabets. Your thumb already knows how to switch between them. Giving the same key a second job could cost you more corrections than voice typing saves.",
  chapters: [
    {
      label: "The baseline",
      title: "Type the name first",
      body: [
        "Before changing anything, note your current setting in Sensay → Settings → Activation key. In a disposable TextEdit document, type a product name, change input source and enter a symbol you use regularly. Remember which hand you used.",
        {
          intro: "In System Settings → Keyboard, check what a press of Globe or Fn does. Check the",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple Dictation shortcut",
          outro: " separately. Apple’s setting controls the built-in feature. Sensay has its own selector."
        }
      ]
    },
    {
      label: "The trial",
      title: "Leave your layout alone",
      body: [
        "Suppose Globe switches alphabets. In Sensay for Mac 0.3.1, select Right Option. Return to TextEdit, hold the right key until recording starts, say “Available in walnut” and release. Wait for the text. Did the sentence appear once in the intended language?",
        "Now repeat the name, layout switch and symbol. If the symbol starts recording too, restore the previous setting. Try Globe only if you can spare it. If both keys are essential, choose Quit Sensay from its menu bar icon before switching layouts again. Keep your keyboard setup and consider a different shortcut in Apple Dictation."
      ]
    },
    {
      label: "The other keyboard",
      title: "Repeat at the desk",
      body: [
        "A laptop result doesn’t settle the choice for an external keyboard. Run the same sentence there. If Fn changes only a hardware function, pick a key that actually starts recording on both devices, or use separate settings when you switch."
      ]
    }
  ],
  cta: [
    "Type the",
    "symbol again.",
    "Keep the setting only if you can still write the whole product name, change layouts and dictate one line without interference."
  ],
  related: [
    "A004",
    "A003"
  ]
};
