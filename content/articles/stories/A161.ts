import type { StorySource } from "./types";

export const story161: StorySource = {
  id: "A161",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-15T16:23:33Z",
  topic: "Names",
  headline: [
    "Get an unfamiliar name right",
    "in dictated text"
  ],
  summary: "Dictate the surrounding sentence, then check the name against the person’s preferred spelling. Replace the whole name by hand, including accents and spacing. Search for other versions in the draft before sending it.",
  cover: {
    type: "before-after",
    title: "A host checks the guest’s reply",
    before: {
      label: "First draft",
      text: "Welcome to our guest, Zoe De Luca."
    },
    after: {
      label: "Guest’s confirmed spelling",
      text: "Welcome to our guest, Zoë de Luca.",
      highlight: "Zoë de Luca"
    }
  },
  lead: "The guest list has “Zoë de Luca.” Your draft shows “Zoe De Luca.” The two sound close enough for a rehearsal. They’ll look quite different on a name badge.",
  chapters: [
    {
      label: "A reliable source",
      title: "Ask which version to print",
      body: [
        "Suppose the guest has confirmed the exact spelling by email. Open a blank draft and say “Welcome to our guest” followed by the name. Finish the take. If the spelling is off, select the name alone and replace it with the confirmed form.",
        "Read across the three parts. Look for the two dots over the e, the lowercase d and the space before Luca. Keep the surrounding comma and period. If the email signature differs from the event form, ask which version the guest wants published."
      ]
    },
    {
      label: "The second appearance",
      title: "Search beyond the first correction",
      body: [
        "The event program also has a speaker bio and a badge preview. Search for “Luca” to catch both versions in this example. Check each result before changing it. Another guest might share the surname.",
        "What if the recognizer produced “Deluca” or a different ending? Scan the speaker lines manually as well. A search can only find the letters you gave it."
      ]
    }
  ],
  cta: [
    "Check the",
    "smallest copy.",
    "Open the badge preview and compare the name with the confirmation again. A corrected introduction doesn’t update a separate badge file."
  ],
  related: [
    "A162",
    "A175"
  ]
};
