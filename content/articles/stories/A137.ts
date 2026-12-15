import type { StorySource } from "./types";

export const story137: StorySource = {
  id: "A137",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Desk microphones",
  headline: [
    "Choosing a microphone",
    "for dictation at a desk"
  ],
  summary: "Move your current mic nearer before buying anything. If your distance from it changes when you lean over your work, try a headset. For a fixed seat and a clear spot near your mouth, a USB desk mic can keep your ears free.",
  cover: {
    type: "decision-tree",
    title: "Spend money or move the mic?",
    question: "Does your present mic capture the whole phrase clearly in both working positions?",
    yes: {
      label: "Keep it",
      detail: "Repeat with ordinary desk noise before buying."
    },
    no: {
      label: "Try a closer position",
      detail: "Retest. If you move a lot, borrow a headset. If you sit still, try a nearby desk mic."
    }
  },
  lead: "You repair clocks at your desk. You sit upright to write the invoice and lean over a magnifier to count the parts. One microphone has to work in both positions.",
  chapters: [
    {
      label: "Your current mic",
      title: "Listen before you transcribe",
      body: [
        "Select your intended input in Sound settings. Use a voice recorder and say “Six brass springs, fifteen teeth.” Repeat with your face over the magnifier. Keep your normal fan running. Listen to the beginnings of “six” and “fifteen”.",
        "If the sound fades, bring the mic nearer and a little to the side of your breath. Retest both positions at the same input level. If both recordings are clear but “fifteen” becomes “fifty”, check the recognition language and try another phrase before blaming the hardware."
      ]
    },
    {
      label: "Two purchases",
      title: "What would change on the desk?",
      body: [
        {
          intro: "A boom follows your head. The",
          link: "https://www.logitech.com/en-us/shop/p/h390-usb-headset.981-001575",
          label: "Logitech H390 USB headset",
          outro: " was listed from US$20.99 in the US store on December 15, 2026. Check the USB connector on your chosen variant. Place the boom beside your mouth and check that its cable stays clear of the parts when you lean forward."
        },
        {
          intro: "For a stationary setup, the",
          link: "https://www.bestbuy.com/product/-/6556752",
          label: "USB Yeti Orb",
          outro: " was listed at US$69.99 by Best Buy in the US on the same date. Put a desk mic close enough to hear you without sitting between your hands and the keyboard. Try it while typing to expose desk vibration. These prices are snapshots before tax and possible adapters."
        }
      ]
    },
    {
      label: "Before paying",
      title: "Borrow one if you can",
      body: [
        "Run the two-position phrase again through the same dictation software with each candidate. Check both the recording and the resulting quantity. Keep your present mic if positioning fixes the loss. Choose a headset if only the moving boom keeps the numbers clear. Choose the desk option if it passes and you prefer to work without headgear."
      ]
    }
  ],
  cta: [
    "Lean over",
    "the magnifier.",
    "Say “fifteen teeth” without lifting your head. Check whether the recording still carries the whole word."
  ],
  related: [
    "A118",
    "A043"
  ]
};
