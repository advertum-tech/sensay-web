import type { StorySource } from "./types";

export const story387: StorySource = {
  id: "A387",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "German compounds",
  headline: [
    "Check a German compound",
    "in dictated instructions"
  ],
  summary: "Dictate the full German instruction. Find the term in the product’s own German documentation and compare it as a whole word. If the draft split it, restore the spelling and capitalization of the complete compound.",
  cover: {
    type: "before-after",
    title: "Printer settings in German technical prose",
    before: {
      label: "Practice error",
      text: "Öffnen Sie die Drucker Einstellungen.",
      highlight: "Drucker Einstellungen"
    },
    after: {
      label: "Edited by hand using the German reference",
      text: "Öffnen Sie die Druckereinstellungen.",
      highlight: "Druckereinstellungen"
    }
  },
  lead: "Deleting the space between Drucker and Einstellungen gets you “DruckerEinstellungen.” It’s a step closer to the word in the manual. One capital letter is still out of place.",
  chapters: [
    {
      label: "The reference",
      title: "Find the noun in a sentence",
      body: [
        {
          intro: "Take “Öffnen Sie die Druckereinstellungen.” It asks the reader to open the printer settings. For an example of the term in a German printer guide, look for Druckereinstellungen in",
          link: "https://support.brother.com/g/b/faqend.aspx?c=de&faqid=faq00000704_000&lang=de&prod=dcp7010l_eu",
          label: "Brother’s German support instructions"
        },
        "Choose German in your dictation tool and speak the whole sentence in a blank note. Stop and compare everything between die and the period. If you got two separate words, select both and paste Druckereinstellungen. Notice the lowercase e after Drucker."
      ]
    },
    {
      label: "The exact match",
      title: "Keep interface labels separate",
      body: [
        {
          intro: "The split version above is a deliberate exercise. A synthetic reading by Anna in our separate",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2 test, multilingual Tiny with German selected, returned “Öffnen Sie die Druckereinstellungen.” That line needed no repair."
        },
        "If you’re quoting an actual menu item, check the installed German interface. A button labeled “Einstellungen” should keep that label. Joining it to the nearest noun in your sentence could send readers looking for a control that doesn’t exist."
      ]
    }
  ],
  cta: [
    "Find the",
    "internal capital.",
    "Search your draft for “DruckerEinstellungen” with case matching on. Check any hits against the word in the manual."
  ],
  related: [
    "A381",
    "A395"
  ]
};
