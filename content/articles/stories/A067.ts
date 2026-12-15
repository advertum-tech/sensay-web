import type { StorySource } from "./types";

export const story067: StorySource = {
  id: "A067",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Mac displays",
  headline: [
    "Dictate a caption",
    "on your second Mac display"
  ],
  summary: "On an extended Mac desktop, click inside the caption field and check the insertion point with a typed character. Leave that field active until your words arrive. A recording indicator on the other screen can stay there.",
  cover: {
    type: "flowchart",
    title: "Two screens and one caption",
    steps: [
      {
        label: "Choose the screen",
        detail: "Put the photo and an editable caption on the external display."
      },
      {
        label: "Find the cursor",
        detail: "Type an x in the caption and remove it there."
      },
      {
        label: "Check both windows",
        detail: "Dictate “Evening ferry” and wait. Only the caption should change."
      }
    ]
  },
  lead: "You have a photo of a ferry on the large monitor and a list of boats on the laptop. Press the recording key and a little bubble lights up over the list. Which document will get the name of the ferry?",
  chapters: [
    {
      label: "The desktop",
      title: "Give each screen a different job",
      body: [
        {
          intro: "If both screens show the same photo and move together, check System Settings → Displays. Select the external display and use the “Use as” menu to extend your desktop.",
          link: "https://support.apple.com/guide/mac-help/extend-mirror-mac-desktop-multiple-displays-mchlb5f905a1/mac",
          label: "Apple’s display guide",
          outro: " explains how to distinguish mirroring from an extended desktop."
        },
        "For a rehearsal, open a spare copy of the photo with its caption editor and a disposable boat list. Drag the caption window onto the large screen. Leave the word “Tugboat” alone on the laptop."
      ]
    },
    {
      label: "The cursor",
      title: "Look just below the ferry",
      body: [
        "Click where a caption belongs. Type x. If it lands in search, open the photo’s caption editor first. If you can’t type there, check that the photo has an editable caption. Remove the test letter once you’ve found it.",
        {
          intro: "With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, say “Evening ferry” and release. Keep your hands off the trackpad until the words arrive or the app reports a problem. Look under the ferry, then at “Tugboat.”"
        },
        "If the caption stays empty, check both windows before trying again. A copy in History on the Mac lets you paste the missing words yourself. If the caption is correct and the boat list unchanged, you can leave the indicator on the laptop."
      ]
    }
  ],
  cta: [
    "Give the ferry",
    "a return trip.",
    "Change the test caption to “Morning ferry” by selecting just “Evening” and typing “Morning.” Confirm you can edit the words where they landed."
  ],
  related: [
    "A140",
    "A334"
  ]
};
