import type { StorySource } from "./types";

export const story412: StorySource = {
  id: "A412",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Paper notes",
  headline: [
    "Turning handwriting",
    "into editable text"
  ],
  summary: "For a clear page, try optical character recognition on a photo and compare it line by line with the original. If the handwriting defeats OCR, read the legible parts aloud into an editor. Leave a visible gap wherever you can’t verify a word.",
  cover: {
    type: "comparison",
    title: "An old list of plants",
    criterion: "Check",
    options: [
      {
        label: "Photo and OCR"
      },
      {
        label: "Reading it aloud"
      }
    ],
    rows: [
      {
        label: "Clear line",
        values: [
          "Compare the converted text with the page.",
          "Speak the line and check the number."
        ]
      },
      {
        label: "Joined letters",
        values: [
          "Mark any uncertain name.",
          "Spell it by hand if you can identify it."
        ]
      },
      {
        label: "Unreadable line",
        values: [
          "Keep a reference to its location.",
          "Say where the gap is. Leave it unresolved."
        ]
      }
    ]
  },
  lead: "A garden notebook contains “12 tulip bulbs” and a variety name written through a coffee ring. A convincing guess could send you shopping for a flower you never planted.",
  chapters: [
    {
      label: "One page",
      title: "Keep the photo beside the result",
      body: [
        {
          intro: "Photograph the page squarely in good light. Rotate it upright and keep the original. For a page you’re allowed to upload, save a clear JPG to Google Drive. Right-click it and choose",
          link: "https://support.google.com/drive/answer/176692?co=GENIE.Platform%3DDesktop&hl=en-11",
          label: "Open with → Google Docs",
          outro: ". Check whether editable text appears below the image. Cursive or faded entries may produce very little usable text."
        },
        "In a sample result, “12 tulip bulbs” might become “I2 tulip bulbs”. Compare the first character against the paper. Type the correct digit and check whether any lines were joined or skipped."
      ]
    },
    {
      label: "One bad line",
      title: "Read only what you can support",
      body: [
        {
          intro: "Leave the corrected bulb count in place. If OCR garbled the rest of the line, delete only that fragment from the editable copy and put the cursor in the gap. Add a new line only if OCR skipped a whole line. In a supported desktop browser, start",
          link: "https://support.google.com/accessibility/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: " and click the microphone. Read only the missing words you can make out. Skip dictation if none are legible. Stop the microphone before the doubtful name. Insert “[variety unclear, page 6, line 4]” by hand."
        },
        "If there’s a seed packet with a matching label, compare it with the original before replacing the marker. Without a second source, keep the marker. A dictation tool hears what you say. It can’t infer the missing ink."
      ]
    },
    {
      label: "The last pass",
      title: "Check in both directions",
      body: [
        "Follow the original down the page to find omissions. Then go through the new text looking for names and quantities you can’t point to on paper. Keep the photo reference until you have resolved them. Save the garden entry under its original date and check you can find it by searching for “tulip”. For an Arabic note with a Latin variety name, check the line direction after pasting. A misplaced number can look like the count for the next plant."
      ]
    }
  ],
  cta: [
    "Search for",
    "the brackets.",
    "Find each “[” in the converted note. Keep the location attached to every unresolved word."
  ],
  related: [
    "A031",
    "A392"
  ]
};
