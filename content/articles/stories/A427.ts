import type { StorySource } from "./types";

export const story427: StorySource = {
  id: "A427",
  status: "published",
  publishedAt: "2026-12-20T17:19:54Z",
  topic: "Apache OpenOffice Writer",
  headline: [
    "Dictate a paragraph",
    "in Apache OpenOffice Writer"
  ],
  summary: "OpenOffice doesn’t list voice input among Writer’s features, so use your computer’s dictation or a separate app with the cursor in a Writer paragraph. On Windows, press Win + H. On a Mac, use Dictation. If no text appears in Writer, dictate into Notepad or TextEdit and paste it. Then save as ODT, reopen the file and check the paragraphs, punctuation and style.",
  cover: {
    type: "flowchart",
    title: "One Italian paragraph from dictation to a reopened ODT",
    steps: [
      {
        label: "New document",
        detail: "Type “Spesa” as Heading 1, press Enter and check that the next paragraph has a body style.",
        icon: "field"
      },
      {
        label: "Dictate",
        detail: "Windows: Win + H. Mac: Dictation. Linux: a dictation app such as Sensay. Set Italian and dictate one sentence, press Enter, dictate the second.",
        icon: "voice"
      },
      {
        label: "Paste if needed",
        detail: "No text in Writer? Dictate into a plain text editor (Notepad, TextEdit or your Linux editor), copy and paste. Check the font after pasting.",
        icon: "text"
      },
      {
        label: "Save and reopen",
        detail: "Save as .odt, close the file and open it again. Check paragraphs, commas, “lunedì” and the heading style.",
        icon: "key"
      }
    ]
  },
  lead: "You keep a household list in Apache OpenOffice Writer and you’d rather say it than type it. The list is in Italian. Before you dictate a whole page, one short paragraph shows whether the words reach Writer, whether the commas survive and whether the file looks the same tomorrow.",
  chapters: [
    {
      label: "Before you start",
      title: "Check the program and the system",
      body: [
        {
          intro: "This guide is for Apache OpenOffice Writer. The",
          link: "https://www.openoffice.org/download/",
          label: "OpenOffice download page",
          outro: " shows Apache OpenOffice 4.1.17 as the current release on December 20, 2026."
        },
        {
          intro: "The",
          link: "https://www.openoffice.org/dev_docs/source/sys_reqs_aoo41.html",
          label: "system requirements for 4.1.x",
          outro: " list Windows versions up to Windows 10 and 11, macOS 10.7 or later on Intel processors and Linux. On a Mac with an ARM processor, OpenOffice runs through Rosetta 2."
        },
        {
          intro: "The",
          link: "https://www.openoffice.org/product/writer.html",
          label: "Writer feature page",
          outro: " doesn’t mention voice input. The words come from your system dictation or a separate dictation app, which types into the paragraph where your cursor is."
        },
        { intro: "If you actually use LibreOffice on Linux, follow the", storyId: "A311", label: "LibreOffice Writer guide", outro: " instead. It covers Sensay History and insertion on Linux." }
      ]
    },
    {
      label: "Test document",
      title: "Prepare a heading and an empty paragraph",
      body: [
        "In Writer, create a new text document. Type “Spesa” and apply the Heading 1 paragraph style. Press Enter. Look at the paragraph style box on the formatting toolbar. If it still shows a heading style, choose a body text style for the new line.",
        "The heading gives you something to check after reopening. If dictation lands in the heading or changes its style, you’ll see it."
      ]
    },
    {
      label: "Dictate",
      title: "Say two sentences in Italian",
      body: [
        "Use this test text: “Domani porto il pane, il latte e due mele.” on the first line and “Ci vediamo lunedì alle otto.” as a second paragraph. It checks a comma, two periods, a paragraph break and an accented letter.",
        {
          intro: "On Windows 10 or 11, add Italian as a language if it isn’t installed (on Windows 11, Settings → Time & language → Language & region → Add a language), then press Win + Space to switch to it. Click in the empty paragraph and press Win + H. Microsoft’s",
          link: "https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f",
          label: "voice typing guide",
          outro: " lists Italian (Italy) and its spoken punctuation: “virgola” for a comma, “punto” for a period and “premi invio” to press Enter. So you say: “Domani porto il pane virgola il latte e due mele punto premi invio Ci vediamo lunedì alle otto punto.” Voice typing needs an internet connection."
        },
        {
          intro: "On a Mac, open System Settings → Keyboard, turn on Dictation and add Italian with the Edit button next to Languages. Click in the empty paragraph and start Dictation with its keyboard shortcut or the Microphone key. Apple’s",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Dictation guide",
          outro: " says you can switch languages by clicking the language next to the cursor, and that Dictation inserts commas and periods automatically in supported languages. If a comma is missing, add it by hand and note it. For the paragraph break, stop Dictation after the first sentence, press Enter and start Dictation again for the second."
        },
        "On Linux, or if you prefer one hold-to-talk key on every system, a separate dictation app is the route. Sensay runs on Linux (x86_64 and ARM64), on Windows 10 and 11 on x64 and on macOS 13 or later. Click in the empty paragraph, hold the recording shortcut (on Linux, the key shown as Activation key in Sensay Settings), say the first sentence and release. The text is inserted at the cursor. Press Enter yourself and repeat for the second sentence. Hosted recognition needs internet access.",
        {
          intro: "The",
          link: "https://www.sensay.app/",
          label: "Sensay site",
          outro: " lists 50+ languages and names English, Spanish, French, German, Portuguese, Russian, Arabic and Japanese, but doesn’t name Italian. Treat the Italian test sentence as your check before you dictate a full page."
        },
        {
          figure: {
            type: "decision-tree",
            title: "After the first sentence",
            question: "Did “Domani porto il pane…” appear in the Writer paragraph?",
            yes: {
              label: "Text appeared",
              detail: "Check the comma and period. Fix them by hand if needed, then dictate the second sentence."
            },
            no: {
              label: "Nothing appeared",
              detail: "Click below Spesa and try once more. Still nothing? Keep the same tool, dictate both sentences into a plain text editor, copy them and paste into the Writer paragraph."
            }
          }
        }
      ]
    },
    {
      label: "Paste route",
      title: "If nothing appears in Writer",
      body: [
        "Check the cursor first. Click in the empty paragraph below Spesa and try once more. If the words still don’t arrive, the dictation tool works but doesn’t type into this window.",
        "Open a plain text editor: Notepad on Windows, TextEdit on a Mac or the text editor that comes with your Linux desktop. Dictate the two sentences there with the same tool and language. Copy them, click in the empty Writer paragraph and paste with Ctrl + V or Command + V.",
        "Look at the paragraph style box and the font box after pasting. If the style changed, select the lines and apply the body style you chose earlier. If the font differs from the rest of the document, the paste brought formatting from the editor. Undo, and paste again as unformatted text if your Edit menu offers that under Paste Special. Otherwise copy from Notepad or another plain text editor, which carries no font.",
        "On Linux or a Mac with Sensay, a sentence that didn’t insert can be copied from Sensay History. Open History, copy the finished line, click in the Writer paragraph and paste it. Check first that the line hasn’t arrived late, so you don’t paste it twice."
      ]
    },
    {
      label: "Save and reopen",
      title: "Make sure the file keeps what you see",
      body: [
        {
          intro: "Choose File → Save As. Enter a file name, check that the file type is the OpenDocument text format (.odt) and click Save. The",
          link: "https://wiki.openoffice.org/wiki/Documentation/OOo3_User_Guides/Getting_Started/Saving_documents",
          label: "OpenOffice guide to saving documents",
          outro: " describes the same dialog."
        },
        "Close the document, open the .odt file again and check four things: “Spesa” is still a heading, “Ci vediamo” starts its own paragraph, the comma and both periods are there, and “lunedì” still has its accent.",
        {
          template: "System and version:\nOpenOffice version:\nDictation tool:\nLanguage: Italian\nText arrived: directly / pasted\nComma after “pane”: dictated / added by hand / missing\nTwo periods: dictated / added by hand / missing\nFont after pasting: same / different / not pasted\n“lunedì” with accent after reopening: yes / no\nTwo paragraphs after reopening: yes / no\nHeading style kept: yes / no",
          label: "Test notes to copy"
        },
        "Fill in the notes once. If the text arrived directly and the last three lines say yes, dictate the rest of the list directly into Writer and fix marks by hand where your notes say “added by hand.” If you had to paste, keep using the paste route for longer text and recheck the style and font after each paste."
      ]
    }
  ],
  cta: [
    "Reopen the",
    "ODT.",
    "Close the file, open it again and check that “lunedì” keeps its accent and “Ci vediamo” starts its own paragraph."
  ],
  related: [
    "A158",
    "A044"
  ]
};
