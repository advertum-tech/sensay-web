import type { StorySource } from "./types";

export const story163: StorySource = {
  id: "A163",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Contact details",
  headline: [
    "Dictate the message,",
    "check the address by hand"
  ],
  summary: "Copy email addresses and URLs from a trusted source when possible. If you have to dictate one, use an unsent note. Compare every character with the source, then check the actual recipient or link destination before sharing.",
  cover: {
    type: "anatomy",
    title: "Two strings worth checking",
    labels: [
      "Beginning",
      "Separator",
      "Remainder"
    ],
    examples: [
      {
        label: "Email",
        parts: [
          "studio+east",
          "@",
          "example.com"
        ]
      },
      {
        label: "Web address",
        parts: [
          "https://example.com",
          "/",
          "Shows/May-2"
        ]
      }
    ]
  },
  lead: "A colleague reads back “studio east.” You remember a plus sign between those words. The event invitation is already written. The safest place to settle the spelling is a plain note with no Send button.",
  chapters: [
    {
      label: "The mailbox",
      title: "Rebuild the pieces",
      body: [
        "The fictional source says studio+east@example.com. Dictate it in the note using your tool’s supported symbol names, or type the parts directly. Stop recording before you edit. Inspect the plus, the single @ and the dot in the domain. Remove spaces added between parts.",
        "If you see studio.east instead, replace the dot between those words with the plus from the source. Keep the dot in example.com. For a real invitation, inspect the full address after the mail app resolves the recipient’s name."
      ]
    },
    {
      label: "The link",
      title: "Inspect what a click would open",
      body: [
        "Compare https://example.com/Shows/May-2 with the source in the illustration. Check the first slash after the domain, both capitals and the hyphen. Don’t automatically lowercase the path.",
        "If the visible text says “May program,” use the editor’s link controls to inspect the underlying address without opening it. If you only heard the address and cannot verify the symbols, ask for a written copy first."
      ]
    }
  ],
  cta: [
    "Change one",
    "character.",
    "Put May-3 behind “May program” in a practice draft. Can you spot the mismatch without sending the message or following the link?"
  ],
  related: [
    "A175",
    "A399"
  ]
};
