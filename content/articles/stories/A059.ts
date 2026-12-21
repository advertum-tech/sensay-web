import type { StorySource } from "./types";

export const story059: StorySource = {
  id: "A059",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-21T15:15:11Z",
  topic: "Mac keyboards",
  headline: [
    "Which key should you hold",
    "for dictation on a Mac?"
  ],
  summary: "Find your Mac dictation shortcut in System Settings → Keyboard → Dictation. Without a Globe key, choose Edit → Start Dictation in an app that lists it, or pick another shortcut there. Try it in TextEdit and press Escape to stop. Sensay has a separate hold key. Choose one that leaves your usual layout switch and symbols available.",
  cover: {
    type: "comparison",
    title: "Which key can you spare for Sensay?",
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
          outro: " separately. Run the shortcut shown there and dictate the product name. Press Escape and check that the name is editable. If you only needed Apple Dictation, you can stop here. Sensay has its own key selector."
        },
        {
          intro: "If your keyboard has no Globe or Fn key, first check that Dictation is turned on in System Settings → Keyboard. Then start it from the menu. In the app you’re typing in, open the Edit menu. If it lists Start Dictation, choose it, dictate the product name and press Escape. If it doesn’t, go back to Keyboard → Dictation, click the Shortcut pop-up menu and choose a shortcut you can press on this keyboard. Apple’s",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Dictation guide",
          outro: " gives Edit > Start Dictation as an alternative to the keyboard shortcut. This menu item starts Apple Dictation only, not Sensay, which records while you hold its key."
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
